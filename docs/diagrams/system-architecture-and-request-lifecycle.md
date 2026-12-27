# System architecture and request lifecycle

Area: `ops`

This page shows the chosen CCNYwhere deployable units and the main request paths across those units.

Owned by: [`docs/architecture.md`](../architecture.md)

Application code has not been added yet. These diagrams record the chosen design.

## System architecture

C4 context: people and external systems around CCNYwhere.

```mermaid
C4Context
title CCNYwhere system context
Person(student, "Student or visitor", "Finds a room, place, or club event")
Person(team, "Team editor or moderator", "Authors the graph and reviews contributions")
System(ccnywhere, "CCNYwhere", "Indoor maps, routing, accounts, and campus places")
System_Ext(campus, "Campus data sources", "Building, floor, and room information; sources still open")
System_Ext(cdn, "Cloudflare R2 and CDN", "Published floor plans, 360s, and approved photos")
System_Ext(resend, "Resend", "Verification and password-reset mail")
Rel(student, ccnywhere, "Searches, routes, and uses signed-in tools")
Rel(team, ccnywhere, "Edits drafts, publishes, and moderates")
Rel(ccnywhere, campus, "Reads map and room data")
Rel(student, cdn, "Loads published files")
Rel(ccnywhere, cdn, "Stores files and mints signed URLs")
Rel(ccnywhere, resend, "Sends account mail")
```

C4 container: the chosen hosts and stores. Replicas are copies of the same Next.js image. Each replica keeps its own in-process published-graph cache.

```mermaid
C4Container
title CCNYwhere containers
Person(student, "Student or visitor", "Uses mobile web")
Person(team, "Team editor or moderator", "Uses the in-app editor and moderation tools")
Container(app, "Next.js app", "Azure Container Apps, min replicas >= 1", "Website, search, server routing, accounts, editor, publish, moderation")
ContainerDb(cache, "Published graph cache", "In-process memory on each replica", "Current snapshot for routing")
ContainerDb(db, "PostgreSQL", "Azure Database for PostgreSQL, Burstable", "Catalog, drafts, snapshots, accounts, reviews, feed")
Container(cdn, "CDN", "Cloudflare custom domain", "Caches published files")
Container(r2pub, "Published object store", "Cloudflare R2 public bucket", "Floor-plan files, 360s, approved photos")
Container(r2priv, "Pending photo store", "Cloudflare R2 private bucket", "Unapproved student photos")
System_Ext(resend, "Resend", "Account mail")
Rel(student, app, "HTTPS: search, route, place card, account")
Rel(team, app, "HTTPS: editor, publish, moderation")
Rel(app, cache, "Reads and reloads snapshot")
Rel(app, db, "SQL on port 5432")
Rel(app, r2pub, "Writes published objects")
Rel(app, r2priv, "Mints signed upload and review URLs")
Rel(student, cdn, "Loads published floor plans, 360s, approved photos")
Rel(cdn, r2pub, "Origin read on cache miss")
Rel(student, r2priv, "Uploads pending photo with signed URL")
Rel(app, resend, "Sends verification and reset mail")
```

## Request lifecycle

Student navigation: search and routing go to the Next.js app. Pathfinding runs on the server against the in-process snapshot. Published floor-plan files and 360s load from the CDN.

```mermaid
sequenceDiagram
  actor Student
  participant App as Next.js on Container Apps
  participant Cache as In-process snapshot cache
  participant Db as Azure Postgres
  participant Cdn as Cloudflare CDN
  participant R2 as R2 published bucket

  Student->>App: Open map for building and floor
  App->>Db: Read published pins and graph version
  Db-->>App: Pins, version
  App-->>Student: Pins and graph version
  Student->>Cdn: Published floor-plan file
  alt CDN hit
    Cdn-->>Student: Floor-plan file
  else CDN miss
    Cdn->>R2: Fetch floor-plan file
    R2-->>Cdn: Floor-plan file
    Cdn-->>Student: Floor-plan file
  end

  Student->>App: Typed place query
  App->>Db: Search published catalog
  Db-->>App: Place suggestions
  App-->>Student: Suggestions
  Note over Student: Pin tap already has a place id. A dropped pin stays on the phone until the route request.

  Student->>App: Route request: start, destination, preferences, last graph version
  App->>Cache: Read current published snapshot
  alt Cache empty after start or restart
    Cache->>Db: Load current published snapshot
    Db-->>Cache: Nodes, edges, checkpoints, version
  end
  Cache-->>App: Snapshot
  Note over App: Snap start and destination. Compute one route on the server. No 360 bytes in the payload.
  App-->>Student: Full navigation payload
  Note over Student: Draw the top-down route. Walking can start here.

  Student->>Cdn: Current checkpoint 360
  Cdn-->>Student: Current 360
  Student->>Cdn: Prefetch next checkpoint 360
  Cdn-->>Student: Next 360
  Note over Student: Arrow tap uses neighbor data already in the payload. Missing or late 360 leaves the top-down route on screen.
```

Signed-in place card, contribution, and account mail. Guests can still search and route. Saves, recents, reviews, photos, and club-leader tools need an account.

```mermaid
sequenceDiagram
  actor Student
  actor Moderator
  participant App as Next.js on Container Apps
  participant Db as Azure Postgres
  participant Cdn as Cloudflare CDN
  participant Priv as R2 private bucket
  participant Pub as R2 published bucket
  participant Mail as Resend

  Student->>App: Sign up or sign in
  App->>Db: Better Auth account and session rows
  App->>Mail: Verification or password-reset mail
  Mail-->>Student: Account email

  Student->>App: Open place card
  App->>Db: Published place, approved reviews, photo metadata
  Db-->>App: Place card data
  App-->>Student: Place card
  Student->>Cdn: Approved photos
  Cdn-->>Student: Photos

  Student->>App: Save place or submit review
  App->>Db: Save row, or review held for approval

  Student->>App: Request photo upload
  App-->>Student: Short-lived signed PUT URL
  Student->>Priv: Upload pending photo
  Moderator->>App: Review pending contribution
  App->>Priv: Signed read of pending photo
  Priv-->>Moderator: Pending photo
  alt Approved
    App->>Pub: Publish photo object
    App->>Db: Mark approved
  else Rejected
    App->>Db: Keep hidden
  end
```

Authoring and publish: students keep routing on the current snapshot while the team edits a draft. A successful publish writes the next snapshot, then each replica reloads its cache.

```mermaid
sequenceDiagram
  actor Team
  actor Student
  participant App as Next.js replica
  participant Db as Azure Postgres
  participant Cache as In-process snapshot cache
  participant R2 as R2 published bucket
  participant Cdn as Cloudflare CDN

  Team->>App: Edit draft graph, places, and checkpoints
  App->>Db: Write draft rows only
  Team->>App: Upload floor plan or 360
  App->>R2: Store versioned object
  Team->>App: Publish
  App->>Db: Run routing checks
  alt Checks fail
    App-->>Team: Publish blocked. Last snapshot stays current.
  else Checks pass
    App->>Db: Write immutable numbered snapshot and point current at it
    App->>Cache: Reload published snapshot
    Note over App: Other replicas reload on their next publish notice or restart. Brief version skew is accepted.
    App-->>Team: Publish succeeded
  end

  Student->>App: New route request
  App->>Cache: Read current snapshot
  Cache-->>App: New or previous version
  App-->>Student: Route payload with graph version
  Student->>Cdn: Floor plan or 360 for that versioned key
  Cdn-->>Student: Published file
```

## Notes

- Update this source in the same change that alters the structure it shows.
- Prefer Mermaid. GitHub renders these diagrams.
- The phone never opens a Postgres connection and never computes the official route.
- Search, routing, accounts, publish, moderation, and Resend calls run in the Next.js container.
- There is no separate search engine, Redis cache, or extra routing container in the current design.
- Postgres is Burstable for now and is reached on port 5432. Built-in PgBouncer stays off until a later General Purpose move.
- `r2.dev` is not the production file host. Published files use the custom domain and CDN.
- Floor-plan and room-list sources, and 360-capture ownership, remain open.

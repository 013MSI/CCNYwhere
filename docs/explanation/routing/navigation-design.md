# Navigation design

Area: `routing`

This page records the chosen indoor-navigation design: stored data, graph authoring, published snapshots, routing, the route lifecycle, and walking-level delivery.

## Context

[`../maps/product-vision.md`](../maps/product-vision.md) describes the student experience. [`../maps/product-baseline.md`](../maps/product-baseline.md) locks the navigation jobs. [`../maps/product-constraints.md`](../maps/product-constraints.md) sets campus-peak load, correctness, and connectivity limits. This page is the system design for the primary feature. The living system map is [`../../architecture.md`](../../architecture.md).

Application code has not been added yet. This design names logical stores and runtime behavior. The chosen database, object store, and host are in [`../../architecture.md`](../../architecture.md).

## How it works

### Stored data

Keep four stores separate. The drawing is not the route, and the 360 image is not the graph.

| Store | What it holds |
| --- | --- |
| Place catalog | Buildings, floors, and searchable places: name, type, building, floor, room, pin position, linked graph node |
| Floor-plan geometry | The top-down drawing for each floor, plus a coordinate system shared by pins, nodes, and dropped pins |
| Navigation graph | Nodes and edges: rooms, doors, junctions, entrances, stairs, elevators, escalators; edge length, vertical type, and step-free flag |
| Walking-level checkpoints | Graph node, position, capture heading, 360 image reference, neighbor links |

The 360 files live in object storage. Graph and catalog metadata live in a relational database. Floor-plan sources and 360-capture permission are still open.

Ground arrows need heading. At checkpoint A, the system uses the floor-plan bearing from A to neighbor B, subtracts A’s capture heading, and draws the arrow at that yaw.

### Hybrid graph authoring

Captures come first. The team shoots 360s at decision points, then places those captures on the floor-plan geometry as checkpoint nodes. The navigation graph still needs authored room nodes, door links, stair, elevator, and escalator edges, and accessibility flags. A photo location alone does not say which door is a classroom or which edge is stairs.

The team edits a draft in an in-app floor-plan editor. Students never route on the draft.

### Publish and validate

A publish step copies a validated draft into an immutable numbered snapshot in the relational database. The router reads only the current published snapshot.

Publish hard-fails routing errors: unlinked places, missing entrances, broken connectivity, unlabeled vertical edges, and missing accessibility flags. Missing 360 files are warnings. Those checkpoints publish with a missing-imagery flag, and the client falls back to the top-down map.

A failed publish leaves the last good snapshot in place. The team can roll current back to the previous version.

### Search and snap

Place search runs against published catalog rows in the relational database, indexed by name, room, building, and type. Guests get catalog suggestions. Signed-in students can also see previous searches.

A pin tap already has a place id. A dropped pin sends building, floor, and coordinates. The router snaps that point to the nearest walkable node or edge on the published snapshot. Default start uses the building entrance node.

### Routing contract

The client sends start, destination, shortest or accessible, and elevator or escalator preference when the building has both. No account is required.

The server reads the current published snapshot from an in-process memory cache, snaps start and destination, computes one route for those preferences, and returns a full navigation payload:

- Graph version
- Snapped start and destination
- Ordered path and floor-plan line
- Checkpoint sequence, headings, neighbor arrows, and image references
- Missing-imagery flags

The payload does not include 360 image bytes. Each routing server loads the current snapshot into memory and reloads it on publish or rollback.

### Route lifecycle

This is the student route from open map to walking level, and what data moves at each step. Floor-plan loads stay separate from the route payload. 360 files stay separate from both.

1. **Open the map.** The client asks for the published floor plan and pins for the current building and floor. The server returns published geometry and pin positions, plus the current graph version. The client caches that floor plan by building, floor, and version.
2. **Choose a destination.** Typed search sends the query to the server. The server searches published catalog rows and returns place suggestions. A pin tap already has a place id. A dropped pin stays on the client as building, floor, and coordinates until the route request.
3. **Choose a start.** The student picks a start place, drops a start pin, or uses the building entrance.
4. **Request one route.** The client sends start, destination, shortest or accessible, elevator or escalator preference when it applies, and the graph version it last saw. No account is required.
5. **Compute on the server.** The router reads the current published snapshot from in-process memory. If the client version is stale, the response still uses the current snapshot and names that version. The router snaps start and destination, computes one path for the requested preferences, and builds the full navigation payload. It does not read 360 image bytes.
6. **Return the payload.** The server sends graph version, snapped start and destination, ordered path, floor-plan line, checkpoint sequence, headings, neighbor arrows, image references, and missing-imagery flags. The client keeps that payload locally and draws the top-down route. The student can start walking from this view.
7. **Enter walking level.** The client fetches the current checkpoint 360 from object storage by the image reference in the payload, then prefetches only the next checkpoint on the path. Ground arrows come from the payload already on the phone.
8. **Advance.** An arrow tap uses the neighbor data already in the payload, jumps to that checkpoint, and fetches the next 360 if it is not already cached.
9. **Fall back.** If a 360 is late or missing, the top-down route stays on screen.
10. **Change preferences.** A new shortest, accessible, elevator, or escalator choice is a new route request. The client replaces the local payload with the new response.
11. **Publish during a walk.** After publish or rollback, the router reloads the new snapshot. A student can finish the route already on the phone. A new route request gets the new graph version.

```mermaid
sequenceDiagram
  participant Client
  participant Catalog
  participant Router
  participant Cache as Snapshot cache
  participant Store as Object storage

  Client->>Catalog: floor plan and pins for building and floor
  Catalog-->>Client: published plan, pins, graph version
  Client->>Catalog: typed place query
  Catalog-->>Client: published place suggestions
  Client->>Router: start, destination, preferences, last graph version
  Router->>Cache: read current published snapshot
  Cache-->>Router: nodes, edges, checkpoints, version
  Router-->>Client: full navigation payload, no 360 bytes
  Client->>Store: current checkpoint image reference
  Store-->>Client: 360 image
  Client->>Store: prefetch next checkpoint image
  Store-->>Client: next 360 image
```

```mermaid
flowchart TD
  capture[Capture 360s and heading] --> place[Place checkpoints on floor plan]
  place --> author[Author rooms, edges, and vertical flags]
  author --> validate{Routing checks pass?}
  validate -->|no| author
  validate -->|yes| publish[Publish immutable snapshot]
  publish --> cache[Router loads snapshot into memory]
  search[Search or drop pin] --> route[Server computes one route]
  cache --> route
  route --> payload[Full navigation payload]
  payload --> map[Top-down route]
  payload --> walk[Current and next 360]
```

### Still open

Do not invent these in later design:

- First-release cut
- First walking-level building
- Floor-plan and room-list sources
- 360-capture ownership and permission

## Why it is this way

The hybrid graph matches the likely capture process and still gives routing the room, stair, elevator, and escalator facts a photo does not contain. See [ADR-0002](../../decisions/0002-hybrid-indoor-navigation-graph.md).

Server routing with a full navigation payload keeps shortest, accessible, and vertical preference in one place, and gives the client enough data for the map and walking level in one response. See [ADR-0003](../../decisions/0003-server-routing-full-navigation-payload.md).

A versioned published snapshot keeps a half-edited stair flag off the class-change path. See [ADR-0004](../../decisions/0004-versioned-published-graph-snapshots.md).

The publish gate blocks a graph that cannot route, and still allows incomplete imagery because the map fallback already covers that. See [ADR-0005](../../decisions/0005-hard-fail-routing-warn-on-imagery.md).

The in-app editor lets the team place captures and check arrows on the same floor plan students will see. See [ADR-0006](../../decisions/0006-in-app-floor-plan-editor.md).

Current-and-next imagery keeps the heavy 360 payload off the route start. See [ADR-0007](../../decisions/0007-current-and-next-checkpoint-imagery.md).

An in-process cache avoids a database or external-cache hop on every route. See [ADR-0008](../../decisions/0008-in-process-router-snapshot-cache.md).

Catalog search in the relational database keeps search and publish on one source of truth. See [ADR-0009](../../decisions/0009-published-catalog-search-in-database.md).

The chosen providers for that design are Azure Database for PostgreSQL, Cloudflare R2 with a custom-domain CDN, and Azure Container Apps. See [ADR-0010](../../decisions/0010-nextjs-on-azure-container-apps.md), [ADR-0011](../../decisions/0011-azure-database-for-postgresql.md), and [ADR-0012](../../decisions/0012-cloudflare-r2-custom-domain-cdn.md).

## Related

- [`../maps/product-vision.md`](../maps/product-vision.md)
- [`../maps/product-baseline.md`](../maps/product-baseline.md)
- [`../maps/product-constraints.md`](../maps/product-constraints.md)
- [`../../architecture.md`](../../architecture.md)
- [`../../diagrams/system-architecture-and-request-lifecycle.md`](../../diagrams/system-architecture-and-request-lifecycle.md)
- [`../../glossary.md`](../../glossary.md)
- [`../../decisions/README.md`](../../decisions/README.md)

# System architecture and request lifecycle

Area: `ops`

This page shows the chosen CCNYwhere deployable units and the main request paths across those units.

Owned by: [`docs/architecture.md`](../architecture.md)

Application code has not been added yet. These diagrams record the chosen design.

## System architecture

### 4. Who uses CCNYwhere and which services it calls

Students and visitors look up rooms, places and events. Club leaders submit events, editors publish maps, and moderators review contributions.

![Students find rooms, club leaders submit events, and editors and moderators manage content. The app connects to campus data, Cloudflare and Resend.](assets/people-and-services.svg)

### 5. What stays inside the app and what crosses the network

Each replica runs the same Next.js image with Better Auth and its own copy of the published routing graph in memory. Browsers use the CDN for public files and short-lived signed URLs for private uploads and reviews.

![Better Auth and the graph cache run inside Next.js. PostgreSQL stores records. The CDN reads published files from R2. Student uploads and moderator reads use signed links to private R2.](assets/app-and-storage.svg)

## Request lifecycle

### 6. Finding Room 104 without signing in

Room 104 and the floor plan are examples. The student can start walking as soon as the route appears on the map.

![A student selects an example room, follows the route from the entrance and checks the final turn in a 360° view. The map remains usable if imagery is missing.](assets/student-navigation.svg)

Next.js returns the pins and graph version. The browser loads the floor plan separately from the CDN. A typed search queries the published catalog in PostgreSQL. A tapped pin already has a place ID, and a dropped pin stays on the phone until the student requests a route.

Next.js calculates one route from the graph in memory, loading the snapshot from PostgreSQL if the cache is empty. In walking view, the browser loads the current 360° image and prefetches only the next one. The [route lifecycle](../explanation/routing/navigation-design.md#route-lifecycle) details the request and response.

### 7A. How sign-in works

Saving places, viewing recents, posting reviews, uploading photos and using club leader tools require an account. Better Auth stores accounts and sessions in PostgreSQL. Resend sends verification and password-reset emails.

![Better Auth verifies the login inside Next.js and stores the session in PostgreSQL. Resend handles only verification and password resets.](assets/sign-in.svg)

### 7B. What you can do on a place card

Next.js reads published place details, approved reviews and photo metadata from PostgreSQL. The browser loads approved photos from the CDN. Saved places are private, and new reviews wait for moderation.

![The place card shows published details, approved reviews and photos. Signed-in students can save a place privately or submit a review for moderation.](assets/place-card.svg)

### 7C. How a student photo becomes public

Next.js gives the student a signed PUT URL to upload a photo to private R2 storage and gives the moderator a separate signed GET URL to inspect it. Both links expire.

![Next.js provides separate signed links for upload and review. Pending photos stay in private R2. Only approved photos appear on the public place card.](assets/photo-review.svg)

On approval, Next.js publishes the photo to the public R2 bucket and marks it approved in PostgreSQL. Rejected photos stay private.

### 8. Publishing a map while students are walking

Editors work on drafts while students use the current map. Routing errors block publication and leave the current snapshot in place. Missing images trigger warnings.

![Routing errors block publication. Missing images produce warnings. After publication each replica reloads its graph, and students can finish routes already on their phones.](assets/map-publishing.svg)

On publication, PostgreSQL stores a new immutable, numbered snapshot and marks it current. Replicas reload their caches after a publish or rollback and can briefly serve different versions. Each route names the graph version it used. The browser loads the corresponding versioned files through the CDN.

## Notes

- Update this source in the same change that alters the structure it shows.
- See [all ten diagrams](README.md) or open the [editable SVGs](assets/).
- The phone never opens a Postgres connection and never computes the official route.
- Search, routing, accounts, publish, moderation, and Resend calls run in the Next.js container.
- There is no separate search engine, Redis cache, or extra routing container in the current design.
- Postgres is Burstable for now and is reached on port 5432. Built-in PgBouncer stays off until a later General Purpose move.
- `r2.dev` is not the production file host. Published files use the custom domain and CDN.
- Floor-plan and room-list sources, and 360-capture ownership, remain open.

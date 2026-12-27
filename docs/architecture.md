# Architecture

Living map of CCNYwhere as it exists today. Update this file when components, data stores, or deployment change. Record *why* a choice was made in [`decisions/`](decisions/), and link the ADR here.

The stack below is chosen. Application code has not been added yet. Replace remaining placeholders when the first services land.

## Overview

CCNYwhere is an indoor navigation app for The City College of New York. It helps people find rooms, routes, and campus places inside buildings. The intended student experience is recorded in [`explanation/maps/product-vision.md`](explanation/maps/product-vision.md). Locked product decisions are in [`explanation/maps/product-baseline.md`](explanation/maps/product-baseline.md). Campus-peak limits are in [`explanation/maps/product-constraints.md`](explanation/maps/product-constraints.md). Indoor-navigation design is in [`explanation/routing/navigation-design.md`](explanation/routing/navigation-design.md).

The chosen runtime is one Next.js container on Azure Container Apps, Azure Database for PostgreSQL on Burstable compute for now, Cloudflare R2 behind a custom-domain CDN, Better Auth in Postgres, and Resend for account mail.

```mermaid
C4Context
title CCNYwhere system context
Person(student, "Student or visitor", "Needs to find a room or place on campus")
System(ccnywhere, "CCNYwhere", "Indoor maps and directions")
System_Ext(campus, "Campus data sources", "Building, floor, and room information")
System_Ext(r2, "Cloudflare R2 and CDN", "Floor plans, 360s, and photos")
System_Ext(resend, "Resend", "Verification and password-reset mail")
Rel(student, ccnywhere, "Searches and follows directions")
Rel(ccnywhere, campus, "Reads map and room data")
Rel(student, r2, "Loads published floor plans and 360s")
Rel(ccnywhere, r2, "Stores files and mints signed URLs")
Rel(ccnywhere, resend, "Sends account mail")
```

## Diagrams

Use the C4 model. Keep source in this file or in [`diagrams/`](diagrams/). Prefer Mermaid so GitHub can render it.

- **Context:** people and external systems. Keep the diagram above current.
- **Container:** deployable units. The chosen units are below. Application code has not been added yet.
- **Component:** major parts inside one container. Draw only when a container is hard to follow in prose.
- **Code:** skip. The source and docstrings are the record at that level.
- **Full architecture and request lifecycle:** [`diagrams/system-architecture-and-request-lifecycle.md`](diagrams/system-architecture-and-request-lifecycle.md).

```mermaid
C4Container
title CCNYwhere containers
Person(student, "Student or visitor", "Uses mobile web")
Container(app, "Next.js app", "Azure Container Apps", "Website, search, routing, accounts, editor, publish")
ContainerDb(db, "PostgreSQL", "Azure Database for PostgreSQL, Burstable", "Catalog, graph, snapshots, accounts, reviews, feed")
Container(r2, "Object storage", "Cloudflare R2", "Floor-plan files, 360s, photos")
Container(cdn, "CDN", "Cloudflare custom domain", "Caches published files")
System_Ext(resend, "Resend", "Account mail")
Rel(student, app, "HTTPS")
Rel(app, db, "SQL on port 5432")
Rel(app, r2, "Stores objects and mints signed URLs")
Rel(student, cdn, "Loads published floor plans and 360s")
Rel(cdn, r2, "Origin reads on cache miss")
Rel(app, resend, "Sends verification and reset mail")
```

## Components

| Component | Responsibility | Stack |
| --- | --- | --- |
| Next.js app | Mobile website, search and place cards, server routing and navigation payload, in-process published-graph cache, accounts, saves, recents, reviews, photos, moderation, club-leader feed tools, floor-plan editor, and publish | Next.js on Azure Container Apps |
| Relational database | Catalog, graph drafts, published snapshots, accounts, saves, recents, reviews, photo metadata, moderation, and feed data | Azure Database for PostgreSQL Flexible Server, Burstable for now |
| Object storage | Floor-plan files, 360 files, and photos | Cloudflare R2 |
| CDN | Cache published floor plans, 360s, and approved photos | Cloudflare custom domain |
| Account mail | Verification and password-reset messages | Resend |

Better Auth runs inside the Next.js container. Sessions live in Postgres. Replicas are copies of the same Next.js image. Each replica loads the current published snapshot into its own memory.

## Boundaries and invariants

- Documentation that describes the running system stays in this repository, next to the code.
- The HTTP API contract is `openapi.yaml` at the repo root.
- A reversed architecture decision is a new ADR, linked from the superseded record.
- Guests can search and route without an account.
- The router reads only the current published snapshot, from in-process memory.
- Student phones do not open Postgres connections.
- Published floor plans, 360s, and approved photos are served from the R2 custom domain and CDN.
- Pending student photos stay in a private R2 bucket and are read with short-lived signed URLs.
- Minimum Container Apps replicas stay at 1 or higher so the in-process graph cache survives quiet periods.
- Search, publish, moderation, and Resend calls run inside the Next.js container.
- Built-in PgBouncer stays off while Postgres is Burstable. The app connects on port 5432.
- Host, port, and pool size stay in config so a later General Purpose move does not require a rewrite.
- There is no separate search engine, Redis cache, or extra routing container in the current design.

## Data

| Store | Owner | Key entities |
| --- | --- | --- |
| Azure Database for PostgreSQL | Next.js app | Buildings, floors, places, graph drafts, published snapshots, accounts, sessions, saves, recents, reviews, photo metadata, moderation, club events |
| In-process memory | Each Next.js replica | Current published graph snapshot for routing |
| Cloudflare R2 | Next.js app for writes; CDN for published reads | Floor-plan files, 360 images, approved photos, pending photos |

The four logical navigation stores stay separate: place catalog, floor-plan geometry, navigation graph, and walking-level checkpoints. Graph and catalog metadata live in Postgres. Floor-plan files and 360 bytes live in R2. Floor-plan and room-list sources, and 360-capture ownership, remain open.

## Integrations

| System | Protocol | Auth |
| --- | --- | --- |
| Azure Database for PostgreSQL | TLS Postgres on port 5432 | Database credentials from config |
| Cloudflare R2 | S3-compatible HTTPS | Server-side R2 credentials; browser uses short-lived signed URLs |
| Cloudflare CDN | HTTPS on a custom domain | Public reads of published objects |
| Resend | HTTPS API | API key from config |

Campus data sources for floor plans and room lists are still open.

## Runtime and deploy

The chosen host is Azure Container Apps. The Next.js image runs with minimum replicas of at least 1. Class-change scale-out adds replicas of that same image. Environments are not provisioned yet. Replica CPU and memory size, the exact Burstable SKU, and the health check are still unchosen.

Postgres uses Burstable compute for now. A later General Purpose move is an Azure SKU change. After that move, built-in PgBouncer on port 6432 is optional. Application queries stay request-scoped so that later pooling change can work.

Published files use versioned R2 keys and cache headers set at upload. Production file serving uses a custom domain, not `r2.dev`.

## Key decisions

- [ADR-0001: Documentation layout and record formats](decisions/0001-documentation-layout-and-record-formats.md)
- [ADR-0002: Hybrid indoor navigation graph](decisions/0002-hybrid-indoor-navigation-graph.md)
- [ADR-0003: Server routing with a full navigation payload](decisions/0003-server-routing-full-navigation-payload.md)
- [ADR-0004: Versioned published graph snapshots](decisions/0004-versioned-published-graph-snapshots.md)
- [ADR-0005: Hard-fail routing checks and warn on missing imagery](decisions/0005-hard-fail-routing-warn-on-imagery.md)
- [ADR-0006: In-app floor-plan editor](decisions/0006-in-app-floor-plan-editor.md)
- [ADR-0007: Load current and next checkpoint imagery](decisions/0007-current-and-next-checkpoint-imagery.md)
- [ADR-0008: In-process router snapshot cache](decisions/0008-in-process-router-snapshot-cache.md)
- [ADR-0009: Published catalog search in the relational database](decisions/0009-published-catalog-search-in-database.md)
- [ADR-0010: Next.js on Azure Container Apps](decisions/0010-nextjs-on-azure-container-apps.md)
- [ADR-0011: Azure Database for PostgreSQL](decisions/0011-azure-database-for-postgresql.md)
- [ADR-0012: Cloudflare R2 with a custom-domain CDN](decisions/0012-cloudflare-r2-custom-domain-cdn.md)
- [ADR-0013: Better Auth and Resend](decisions/0013-better-auth-and-resend.md)
- [ADR-0014: Burstable Postgres for now](decisions/0014-burstable-postgres-now.md)

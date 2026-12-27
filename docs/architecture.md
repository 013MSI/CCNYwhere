# Architecture

Living map of CCNYwhere as it exists today. Update this file when components, data stores, or deployment change. Record *why* a choice was made in [`decisions/`](decisions/), and link the ADR here.

The project does not have application code yet. Replace the placeholders below when the first services land.

## Overview

CCNYwhere is an indoor navigation app for The City College of New York. It helps people find rooms, routes, and campus places inside buildings. The intended student experience is recorded in [`explanation/maps/product-vision.md`](explanation/maps/product-vision.md). Locked product decisions are in [`explanation/maps/product-baseline.md`](explanation/maps/product-baseline.md). Campus-peak limits are in [`explanation/maps/product-constraints.md`](explanation/maps/product-constraints.md). Indoor-navigation design is in [`explanation/routing/navigation-design.md`](explanation/routing/navigation-design.md).

```mermaid
C4Context
title CCNYwhere system context
Person(student, "Student or visitor", "Needs to find a room or place on campus")
System(ccnywhere, "CCNYwhere", "Indoor maps and directions")
System_Ext(campus, "Campus data sources", "Building, floor, and room information")
Rel(student, ccnywhere, "Searches and follows directions")
Rel(ccnywhere, campus, "Reads map and room data")
```

## Diagrams

Use the C4 model. Keep source in this file or in [`diagrams/`](diagrams/). Prefer Mermaid so GitHub can render it.

- **Context:** people and external systems. Keep the diagram above current.
- **Container:** deployable units (web app, API, database). Add this when those units exist.
- **Component:** major parts inside one container. Draw only when a container is hard to follow in prose.
- **Code:** skip. The source and docstrings are the record at that level.

## Components

| Component | Responsibility | Stack |
| --- | --- | --- |
| _TBD_ | Application code has not been added yet. | See README **Built With**. |

## Boundaries and invariants

- Documentation that describes the running system stays in this repository, next to the code.
- The HTTP API contract is `openapi.yaml` at the repo root.
- A reversed architecture decision is a new ADR, linked from the superseded record.

## Data

No application data stores yet. When they exist, list each store, who owns which tables or collections, and the key entities (buildings, floors, rooms, routes).

## Integrations

No external integrations yet. List each vendor or campus system, the protocol, and how auth works.

## Runtime and deploy

No runtime yet. When the app is hosted, record environments, how it ships, and the health check.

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

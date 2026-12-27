# Architecture

Living map of CCNYwhere as it exists today. Update this file when components, data stores, or deployment change. Record *why* a choice was made in [`decisions/`](decisions/), and link the ADR here.

The project does not have application code yet. Replace the placeholders below when the first services land.

## Overview

CCNYwhere is an indoor navigation app for The City College of New York. It helps people find rooms, routes, and campus places inside buildings. The intended student experience is recorded in [`explanation/product-vision.md`](explanation/product-vision.md). Locked product decisions for later constraints are in [`explanation/product-baseline.md`](explanation/product-baseline.md).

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

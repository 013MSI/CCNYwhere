---
status: accepted
date: 2026-12-27
decision-makers: CCNYwhere maintainers
consulted: none
informed: contributors and coding agents
---

# Server routing with a full navigation payload

## Context and Problem Statement

A lost student needs one correct route for the current preferences, then walking-level checkpoints. Where should routing run, and what should one route response include?

## Decision Drivers

* A route must be ready in a couple of seconds during a class change.
* Shortest, accessible, and elevator or escalator preference must stay correct.
* Walking-level imagery is the dominant payload and can arrive after the top-down route.
* Indoor mobile web may have a weak connection.

## Considered Options

* Server routing with a full navigation payload
* Server routing with a path-only payload
* Server routing with a dual-route payload
* Downloadable building pack with on-phone routing

## Decision Outcome

Chosen option: "Server routing with a full navigation payload", because one response can drive the map and walking level for the student's current preferences, while 360 files load afterward.

### Consequences

* Good, because the path, floor-plan line, checkpoints, headings, and arrows stay consistent with the router.
* Bad, because a preference change needs a new route request, and the routing service owns the walking-level metadata contract.

### Confirmation

A route response contains one path for the requested preferences, checkpoint metadata, and image references. It does not contain 360 image bytes. The client does not compute the official route.

## Pros and Cons of the Options

### Server routing with a full navigation payload

Return path, line, checkpoints, headings, and arrows. Load 360s as the student walks.

* Good, because one request makes the route usable on the map and in walking level.
* Bad, because the response is larger than a list of node ids.

### Server routing with a path-only payload

Return node ids. The client fetches checkpoint metadata and computes arrows.

* Good, because the first response is smaller.
* Bad, because extra round trips and split logic hurt weak indoor connections and correctness.

### Server routing with a dual-route payload

Return shortest and accessible routes together.

* Good, because the student can toggle without a second request.
* Bad, because every request does unused work, and vertical preference multiplies variants.

### Downloadable building pack with on-phone routing

The phone downloads the graph and routes locally.

* Good, because routing can continue on a weak connection after the pack is present.
* Bad, because a closed stair or graph fix takes longer to reach every client.

## More Information

See [`../explanation/routing/navigation-design.md`](../explanation/routing/navigation-design.md).

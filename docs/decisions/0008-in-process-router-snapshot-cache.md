---
status: accepted
date: 2026-12-27
decision-makers: CCNYwhere maintainers
consulted: none
informed: contributors and coding agents
---

# In-process router snapshot cache

## Context and Problem Statement

Class-change bursts send many route requests at once. The published graph changes only on publish. Where should the router keep the current snapshot?

## Decision Drivers

* A route must return in a couple of seconds.
* The building graph is small next to 360 imagery.
* A small student team must operate the system during campus hours.
* Publish and rollback must reach the router.

## Considered Options

* In-process memory cache
* Database read on every request
* Shared external cache

## Decision Outcome

Chosen option: "In-process memory cache", because each routing server can pathfind on a local copy of the current published snapshot and reload it on publish or rollback, with no extra hop on each route.

### Consequences

* Good, because route requests avoid repeated graph reads and an extra cache service.
* Bad, because two routing servers can briefly disagree after publish if one reloads later than the other.

### Confirmation

The router pathfinds on an in-memory published snapshot. Draft rows are not cached for student routing. Publish or rollback reloads that cache.

## Pros and Cons of the Options

### In-process memory cache

Each routing server keeps the current snapshot in memory.

* Good, because the hot path has no extra network hop.
* Bad, because each server must reload on publish, and version skew is possible across servers.

### Database read on every request

Read published nodes and edges for each route.

* Good, because the router always sees the latest published rows.
* Bad, because class-change bursts put repeated graph reads on the database.

### Shared external cache

Store the snapshot in a separate cache service.

* Good, because many servers can share one copy.
* Bad, because every route pays an extra hop unless each server also keeps a local copy, and the team must operate another service.

## More Information

See [`../explanation/routing/navigation-design.md`](../explanation/routing/navigation-design.md). Revisit if the project runs many routing servers and publish skew becomes a real problem.

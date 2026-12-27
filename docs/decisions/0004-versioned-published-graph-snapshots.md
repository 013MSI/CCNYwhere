---
status: accepted
date: 2026-12-27
decision-makers: CCNYwhere maintainers
consulted: none
informed: contributors and coding agents
---

# Versioned published graph snapshots

## Context and Problem Statement

The team edits the indoor graph over time. Students need a stable graph during class changes. What should the router read?

## Decision Drivers

* A wrong room, stair, or elevator edge is a reliability failure.
* Draft edits must not change live routes mid-passing-period.
* Route payloads need a graph version.
* The team must be able to roll back a bad publish.

## Considered Options

* Versioned database snapshot
* Live database tables
* Published file artifact

## Decision Outcome

Chosen option: "Versioned database snapshot", because authoring can continue on a draft while the router reads an immutable numbered snapshot from the relational database.

### Consequences

* Good, because students keep routing on the last published graph until a new version is published.
* Bad, because the team must publish before a graph fix reaches students.

### Confirmation

Route responses include a snapshot version. The router does not read draft rows. Rollback points current at a previous published version.

## Pros and Cons of the Options

### Versioned database snapshot

Keep a draft, publish an immutable snapshot, route on the current published version.

* Good, because publish is an explicit correctness gate.
* Bad, because a fix is invisible until publish.

### Live database tables

The router always reads current node and edge rows.

* Good, because authoring is simpler.
* Bad, because a mid-edit change can reach students during a class change.

### Published file artifact

Export the graph as a versioned file the router loads.

* Good, because reads can be fast.
* Bad, because publishing and rollback become a file-release process beside the database.

## More Information

See [`../explanation/routing/navigation-design.md`](../explanation/routing/navigation-design.md).

---
status: accepted
date: 2026-12-27
decision-makers: CCNYwhere maintainers
consulted: none
informed: contributors and coding agents
---

# Hard-fail routing checks and warn on missing imagery

## Context and Problem Statement

A draft graph must be safe to publish. Walking-level imagery may be incomplete. How strict should the publish gate be?

## Decision Drivers

* Students must be able to search, snap, and follow a shortest or accessible route.
* Elevator and escalator preference needs labeled vertical edges.
* Missing imagery already falls back to the top-down map.
* A graph fix should not wait on one missing photo.

## Considered Options

* Hard-fail routing, warn on imagery
* Hard-fail everything, including missing 360 files
* Warn-only publish

## Decision Outcome

Chosen option: "Hard-fail routing, warn on imagery", because a disconnected or mislabeled graph cannot navigate, while missing 360 files can still fall back to the map.

### Consequences

* Good, because publish cannot ship broken places, connectivity, accessibility, or vertical labels.
* Bad, because walking-level coverage can be incomplete on a published snapshot.

### Confirmation

Publish is blocked by routing validation errors. Missing 360 files produce warnings and missing-imagery flags. The previous snapshot stays current if publish fails.

## Pros and Cons of the Options

### Hard-fail routing, warn on imagery

Block routing errors. Allow missing 360 files with a warning.

* Good, because map fallback covers incomplete capture.
* Bad, because some published routes have no walking-level imagery.

### Hard-fail everything, including missing 360 files

Block publish until every checkpoint has imagery and heading.

* Good, because walking-level coverage is complete.
* Bad, because one missing photo can hold back a graph fix.

### Warn-only publish

Show problems and still allow publish.

* Good, because draft iteration is faster.
* Bad, because a bad stair or elevator label can reach students.

## More Information

See [`../explanation/routing/navigation-design.md`](../explanation/routing/navigation-design.md).

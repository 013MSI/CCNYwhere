---
status: accepted
date: 2026-12-27
decision-makers: [Project maintainer]
---

# Route between declared floor stops

## Context and Problem Statement

The prototype reuses a traced floor for a multi-floor demonstration. A staircase or elevator may serve only part of a building. Which connections can the planner use?

## Considered Options

* Connect every copy of each vertical landmark.
* Specify hallway waypoints and declare the floors each connector serves.

## Decision Outcome

Chosen option: "Specify hallway waypoints and declare the floors each connector serves", because an explicit list supports restricted stops, intermediate transfers and disconnected floors.

### Consequences

* Good, because a stable marker ID links the route to a doorway even after a label changes.
* Bad, because the mapper must check each connection and waypoint. The duplicated layout cannot represent different corridor shapes on individual floors.

### Confirmation

The [browser test](../../web/test_editor.py) checks a transfer between two connections with different stops and a preference that makes the destination unreachable.

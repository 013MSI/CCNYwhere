---
status: accepted
date: 2026-12-27
decision-makers: CCNYwhere maintainers
consulted: none
informed: contributors and coding agents
---

# Hybrid indoor navigation graph

## Context and Problem Statement

CCNYwhere needs an indoor graph that can route a student and support walking-level 360 checkpoints. Captures will likely be taken first, then placed on the floor plan. How should the navigation graph be built?

## Decision Drivers

* Routing needs rooms, doors, stairs, elevators, escalators, and accessibility flags.
* Walking level needs located 360 checkpoints with heading.
* Dropped pins and default entrance starts must snap onto the graph.
* Floor-plan drawings are the visual layer, not the route.

## Considered Options

* Plan-first authored graph
* Capture-first panorama graph
* Hybrid graph: capture first, place checkpoints, then author the remaining routing graph
* Checkpoint-only graph

## Decision Outcome

Chosen option: "Hybrid graph: capture first, place checkpoints, then author the remaining routing graph", because captures can become walking-level nodes while rooms, vertical edges, and accessibility still get explicit graph data.

### Consequences

* Good, because the team can shoot decision points first and still route to classrooms, dropped pins, and accessible paths.
* Bad, because the team must author edges and place links after capture, not treat photo locations as the whole graph.

### Confirmation

A published building snapshot contains checkpoint nodes from captures plus authored room, stair, elevator, and escalator edges. Routing does not pathfind on floor-plan pixels alone.

## Pros and Cons of the Options

### Plan-first authored graph

Mark nodes on the floor plan, then capture 360s at those points.

* Good, because routing can exist before imagery.
* Bad, because the expected field process is capture first.

### Capture-first panorama graph

Shoot 360s, then snap them to the floor plan and link neighbors.

* Good, because it matches Street View-style collection.
* Bad, because rooms, dropped pins, and accessible edges still need a routing graph.

### Hybrid graph: capture first, place checkpoints, then author the remaining routing graph

Place captures as checkpoint nodes, then add the routing facts photos do not contain.

* Good, because walking level and routing share one published graph.
* Bad, because authoring remains a required team step.

### Checkpoint-only graph

Treat placed 360 locations as the whole navigation graph.

* Good, because authoring is smaller.
* Bad, because dropped-pin, door-level, and accessible-route accuracy suffer.

## More Information

See [`../explanation/routing/navigation-design.md`](../explanation/routing/navigation-design.md).

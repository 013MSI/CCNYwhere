---
status: accepted
date: 2026-12-27
decision-makers: CCNYwhere maintainers
consulted: none
informed: contributors and coding agents
---

# Load current and next checkpoint imagery

## Context and Problem Statement

Walking-level 360 images are the dominant payload. A class-change burst can put many students on routes at once. How should the client load checkpoint imagery?

## Decision Drivers

* The top-down route must stay usable if imagery is late.
* The next checkpoint should be usable before the student reaches the turn.
* Campus-peak traffic is 1,500 to 2,500 concurrent sessions.
* Indoor connections may be weak.

## Considered Options

* Current and next checkpoint
* Prefetch the whole route
* On-demand only

## Decision Outcome

Chosen option: "Current and next checkpoint", because the client can keep the route payload locally, show the current 360, and prefetch only the next stop.

### Consequences

* Good, because route start is not blocked on every panorama in the building or on the path.
* Bad, because a fast walk can still reach a turn before the next image arrives, in which case the map fallback stays available.

### Confirmation

After a route payload arrives, the client loads the current checkpoint image and prefetches the next checkpoint on that path. It does not download the whole building's 360 set to start navigation.

## Pros and Cons of the Options

### Current and next checkpoint

Load the current 360 and prefetch the next one.

* Good, because imagery cost stays bounded during a burst.
* Bad, because later checkpoints are not warm yet.

### Prefetch the whole route

Download every 360 on the path after the route arrives.

* Good, because walking level is smoother on a good connection.
* Bad, because many simultaneous route starts create a heavy imagery burst.

### On-demand only

Load a 360 only when the student opens that checkpoint.

* Good, because the start is lightest.
* Bad, because the next turn is more likely to wait on a weak indoor connection.

## More Information

See [`../explanation/routing/navigation-design.md`](../explanation/routing/navigation-design.md).

---
status: accepted
date: 2026-12-27
decision-makers: CCNYwhere maintainers
consulted: none
informed: contributors and coding agents
---

# In-app floor-plan editor

## Context and Problem Statement

The team must place captures, draw edges, link places, validate, and publish. What authoring tool should they use?

## Decision Drivers

* Checkpoints, arrows, and doors must line up with the floor plan students see.
* A small student team needs one edit loop.
* Floor-plan sources and 360 permission are still open.
* Draft edits must stay off the published snapshot.

## Considered Options

* In-app floor-plan editor
* File import from spreadsheets or GeoJSON
* External GIS plus scripts

## Decision Outcome

Chosen option: "In-app floor-plan editor", because the team can place captures, inspect edges, preview routes, validate, and publish on the same floor-plan geometry.

### Consequences

* Good, because visual checks for arrows, doors, and alignment happen in the product.
* Bad, because the project must build and maintain a team-only editor.

### Confirmation

Draft graph edits happen in the team editor. Publish is a separate action. Students never see draft nodes.

## Pros and Cons of the Options

### In-app floor-plan editor

A team-only editor in CCNYwhere.

* Good, because authoring, preview, validation, and publish share one surface.
* Bad, because the editor is extra product work.

### File import from spreadsheets or GeoJSON

Author graph files, then import into the draft.

* Good, because files are familiar.
* Bad, because visual checking of arrows and floor-plan alignment is weaker.

### External GIS plus scripts

Draw the graph in a GIS tool and import with scripts.

* Good, because GIS geometry tools are strong.
* Bad, because the toolchain is heavy for a small student team.

## More Information

See [`../explanation/routing/navigation-design.md`](../explanation/routing/navigation-design.md).

# Architecture

## Overview

CCNYwhere currently supports local walkthrough review. A mapper extracts frames, checks text and traces a schematic. A reviewer can correct labels, preview routes across copies of a traced floor and inspect independent sparse scans.

```mermaid
C4Context
title CCNYwhere walkthrough review
Person(mapper, "Mapper", "Prepares and checks an indoor layout")
System(app, "CCNYwhere", "Processes recordings and displays editable schematics")
System_Ext(camera, "Phone camera", "Records walkthroughs")
Rel(mapper, app, "Traces geometry and edits labels")
Rel(camera, app, "Supplies video files")
```

## Diagrams

```mermaid
C4Container
title Local walkthrough tools
Person(mapper, "Mapper")
System_Boundary(local, "CCNYwhere") {
  Container(parser, "Video scripts", "Swift and Python", "Extracts frames, reads text and reconstructs sections")
  ContainerDb(files, "Review directory", "Local files", "Stores frames, layout and optional scan data")
  Container(build, "Page builder", "Python", "Combines the layout and viewer assets")
  Container(editor, "Review page", "HTML, CSS and JavaScript", "Displays schematics, computes routes and stores label edits")
}
Rel(mapper, parser, "Selects a recording")
Rel(parser, files, "Writes frames, OCR and scans")
Rel(mapper, files, "Supplies the traced layout")
Rel(build, files, "Reads layout and optional point clouds")
Rel(build, editor, "Generates local HTML")
Rel(editor, files, "Reads evidence frames")
Rel(mapper, editor, "Checks and edits labels")
```

## Components

| Component | Responsibility | Stack |
| --- | --- | --- |
| [Video scripts](../scripts/video/) | Extract frames, read text, match features and export scans | AVFoundation, Vision, PyCOLMAP, NumPy, Pillow |
| [Editor](../web/) | Build a review page, render schematics and clouds, edit labels | Python standard library, browser Canvas |
| [Route planner](../web/routing.js) | Find paths with Dijkstra’s algorithm and describe turns and transfers | Browser JavaScript |

## Boundaries and invariants

- The [workflow](how-to/build-a-walkthrough-review.md) uses local files. The editor has no dependency on the reconstruction runtime.
- The two schematic views share marker IDs and labels. Scans have independent coordinates. The prototype does not infer a navigable floor plan.
- Optional routing data declares hallway walks and connector stops. Marker IDs and floor indices identify endpoints independently of edited labels.

## Data

Recordings in `videos/` and working files in `output/` stay outside version control. Each review has a layout, evidence frames and optional point clouds. Browser storage holds labels by review key. JSON exports allow recovery across paths and browsers.

## Integrations

Swift uses local macOS media and text recognition frameworks. PyCOLMAP performs CPU reconstruction. No remote service is required at runtime.

## Runtime and deploy

Run the scripts locally and open the generated HTML beside its frame directory. There is no hosted deployment or HTTP API.

## Key decisions

- [ADR-0001: Documentation layout and record formats](decisions/0001-documentation-layout-and-record-formats.md)
- [ADR-0002: Separate video processing from browser review](decisions/0002-separate-video-processing-and-review.md)
- [ADR-0003: Route between declared floor stops](decisions/0003-route-between-declared-floor-stops.md)

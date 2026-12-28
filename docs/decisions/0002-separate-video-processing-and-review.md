---
status: accepted
date: 2026-12-27
decision-makers: [Project maintainer]
---

# Separate video processing from browser review

## Context and Problem Statement

Walkthrough processing requires native video tools and can produce large, private artifacts. Reviewers need to edit labels without repeating reconstruction. How should the two steps share data?

## Considered Options

* Keep processing code, browser code and recording-specific data together.
* Separate processing and review with local files.

## Decision Outcome

Chosen option: "Separate processing and review with local files", because reviewers can work offline and the repository can contain reusable source without private walkthroughs.

### Consequences

* Good, because the editor can run without the video parser or a server.
* Bad, because reviewers moving a review must retain its frame directory and back up browser edits.

### Confirmation

Build the [walkthrough review](../how-to/build-a-walkthrough-review.md) with a hand-authored layout and no scan data. Verify that the synthetic editor test passes without native video tools.

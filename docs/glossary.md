# Glossary

Project terms. Add a row when a word has a CCNYwhere-specific meaning.

| Term | Meaning |
| --- | --- |
| ADR | Architecture Decision Record. A numbered Markdown file in [`decisions/`](decisions/) that captures one decision and why it was made. |
| Branch name | Git branch label in the form `<type>/<area>/<issue>-<short-description>`. See [`reference/branch-naming.md`](reference/branch-naming.md). |
| Docs area | Product area used to index and later split docs folders: `maps`, `routing`, `ui`, `api`, `data`, `docs`, `ops`. See [`reference/docs-areas.md`](reference/docs-areas.md). |
| C4 | A diagram model with Context, Container, Component, and Code views. |
| Changelog | [`CHANGELOG.md`](../CHANGELOG.md). Notable changes grouped by version, written for people. |
| Conventional Commits | Commit message format `<type>(<area>): <summary>`. See [`reference/commit-messages.md`](reference/commit-messages.md). |
| Container | In C4, a deployable or runnable unit such as a web app, API, or database. |
| Diátaxis | A way of organizing docs into tutorials, how-to guides, reference, and explanation. |
| Docstring | Documentation written in source next to a module, class, or function. |
| Living doc | A page that must always match the system as it is today. |
| OpenAPI | The standard format for an HTTP API contract. This project stores it as `openapi.yaml`. |
| Pull request | GitHub review request that merges a named branch into `main`. See [`reference/pull-requests.md`](reference/pull-requests.md). |
| Record | A point-in-time document that is not silently rewritten after it is accepted or released. |
| Walking level | Indoor equivalent of street level: 360-degree views at checkpoints along a route. |
| Checkpoint | A discrete walking-level vantage point where the student can look around in 360 degrees. |
| Immersive view | Stretch feature that plays checkpoint imagery in route order as a rough first-person preview of the walk. |
| Top-down view | Default map view of campus and floor plans, used before or during navigation. |
| Place card | The panel that opens when a student taps a pin, showing place facts, photos, reviews, and actions such as Directions and Save. |
| Hold for review | Moderation rule: student photos and reviews stay hidden until the team approves them. |
| Accessible route | A distinct route option that prefers paths a student can use without stairs. |
| Elevator or escalator preference | A student routing choice used when a building has both an elevator and an escalator. Accessible routing still prefers the step-free path. |
| Club leader | An account tag that lets a student submit club events to the feed. |
| Product baseline | [`explanation/maps/product-baseline.md`](explanation/maps/product-baseline.md). Locked product decisions used to write constraints. |
| Product constraints | [`explanation/maps/product-constraints.md`](explanation/maps/product-constraints.md). Campus-peak load, reliability, and product limits used for system design. |
| Campus-peak student target | Constraint target: first-weeks class-change peaks across the CCNY student body, with a buffer for Randolph students and visitors. |
| Published graph snapshot | An immutable numbered copy of a building graph that the router reads. Draft edits stay unpublished until validation passes. |
| Navigation design | [`explanation/routing/navigation-design.md`](explanation/routing/navigation-design.md). Chosen indoor graph, routing contract, and walking-level delivery. |

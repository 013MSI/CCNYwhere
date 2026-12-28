# CCNYwhere documentation

This folder is the project documentation. Start here, then open the page that matches what you need.

The root [`README.md`](../README.md) is the front door: what CCNYwhere is and where to go next. [`CHANGELOG.md`](../CHANGELOG.md) records notable changes by version. [`AGENTS.md`](../AGENTS.md) tells coding agents which templates and formats to follow.

## Where things live

Start with [Build a walkthrough review](how-to/build-a-walkthrough-review.md) to process a recording and edit labels.

| Path | What it is | Kind |
| --- | --- | --- |
| [`architecture.md`](architecture.md) | System map, C4 diagrams, components, data, runtime | Explanation (living) |
| [`how-to/`](how-to/) | Task guides: how to do one job in this repo | How-to |
| [`explanation/`](explanation/) | Why the system works this way | Explanation |
| [`reference/`](reference/) | Facts: config, modules, data shapes, [branch names](reference/branch-naming.md), [docs areas](reference/docs-areas.md), [commit messages](reference/commit-messages.md), [pull requests](reference/pull-requests.md) | Reference |
| [`runbooks/`](runbooks/) | What to do when something breaks | How-to |
| [`decisions/`](decisions/) | Architecture Decision Records (ADRs) | Record (immutable once accepted) |
| [`diagrams/`](diagrams/) | Mermaid (or PlantUML) source for diagrams | Source |
| [`templates/`](templates/) | Copy-from templates for every doc type | Templates |
| [`glossary.md`](glossary.md) | Project terms | Reference |

HTTP API contracts live at the repo root as [`openapi.yaml`](../openapi.yaml) once the first route exists. Until then, copy [`templates/openapi.yaml`](templates/openapi.yaml).

Bugs live in [GitHub Issues](https://github.com/013MSI/CCNYwhere/issues), using [`templates/bug-report.md`](templates/bug-report.md). Do not keep a bug list in Markdown.

## How to add a document

1. Copy the matching file from [`templates/`](templates/).
2. Put the copy in the folder for that kind of doc. While that folder is still flat, use `docs/<kind>/<page>.md`.
3. Fill every required heading. Delete instructional comments in `{braces}`.
4. Declare the page’s area in the folder `README.md` index. Use an area from [`reference/docs-areas.md`](reference/docs-areas.md).
5. Link the new page from that folder `README.md`. Link it from this portal only if it is a new top-level entry.
6. If the change is user-facing or operationally notable, add a line under `Unreleased` in [`CHANGELOG.md`](../CHANGELOG.md).

## Area growth

`how-to/`, `explanation/`, `reference/`, `runbooks/`, and `diagrams/` start flat. Split a kind-folder into `docs/<kind>/<area>/` only when that folder’s index lists two or more areas. Details: [`reference/docs-areas.md`](reference/docs-areas.md).

## Living docs vs records

- **Living:** `architecture.md`, how-tos, explanation, reference, runbooks, glossary, `openapi.yaml`. These must describe the system as it is today.
- **Records:** ADRs and changelog version sections. Once accepted or released, do not rewrite history. A reversed decision is a new ADR that supersedes the old one. A later release gets a new changelog heading.

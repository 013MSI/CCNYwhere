# Diagrams

Diagram source lives here, or inline in the doc that owns the picture. Prefer Mermaid so GitHub renders it and pull requests can diff the source.

Copy [`../templates/diagram.md`](../templates/diagram.md) when a diagram needs its own file. Declare the area in the index below. Area names and the split rule: [`../reference/docs-areas.md`](../reference/docs-areas.md).

## Index

| Page | Area | What it covers |
| --- | --- | --- |
| — | — | No standalone diagram files yet. Inline diagrams in `architecture.md` or an ADR do not need a row here. |

Rules:

- Keep the source in Git. A PNG or SVG may be exported for a slide or a site, and the text source stays the record.
- Embed the diagram in [`../architecture.md`](../architecture.md), an ADR, or another owning page, with one sentence that says what the picture shows.
- Use C4 for system structure: Context, then Container, then Component only if needed.
- Use a sequence diagram for a call flow across components.
- Update the diagram in the same change that alters the structure it shows.

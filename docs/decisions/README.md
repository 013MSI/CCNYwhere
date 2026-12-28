# Architecture Decision Records

An ADR captures one decision that shapes the system: the problem, the options, the choice, and the consequences. ADRs are records. After an ADR is accepted, do not rewrite its outcome. If the team changes its mind, write a new ADR and mark the old one `superseded by ADR-NNNN`.

This project uses [MADR](https://adr.github.io/madr/) (Markdown Architectural Decision Records).

## File names

```text
docs/decisions/NNNN-short-title-with-dashes.md
```

- `NNNN` is a zero-padded sequence number: `0001`, `0002`, …
- The title is lowercase, words separated by dashes.
- Numbers are never reused, including for rejected or superseded ADRs.

The next number is one higher than the highest existing ADR in this folder.

## Required shape

Every ADR MUST include the YAML front matter and headings in [`../templates/adr.md`](../templates/adr.md).

### Front matter

| Field | Required | Values |
| --- | --- | --- |
| `status` | yes | `proposed`, `accepted`, `rejected`, `deprecated`, or `superseded by ADR-NNNN` |
| `date` | yes | `YYYY-MM-DD` of the last status change |
| `decision-makers` | yes | People or roles who made the call |
| `consulted` | no | People whose opinions were sought |
| `informed` | no | People who were told the outcome |

### Headings

Use these `##` headings, in this order:

1. **Context and Problem Statement** — the situation and the question, in a few sentences. Link issues or docs when they exist.
2. **Decision Drivers** — constraints and qualities that matter (optional only if the context already makes them obvious).
3. **Considered Options** — a bullet list of real alternatives, including the chosen one.
4. **Decision Outcome** — `Chosen option: "…", because …`
5. **Consequences** — `Good, because …` and `Bad, because …` (under Decision Outcome as `### Consequences`)
6. **Confirmation** — how a later reader can tell the decision was followed (optional but preferred)
7. **Pros and Cons of the Options** — one `###` subsection per option (optional if the outcome section already compares them clearly)
8. **More Information** — links, follow-ups, revisit date (optional)

The `#` title is a short phrase that names the decision, for example `Use OpenAPI YAML as the HTTP contract`.

## Lifecycle

1. Copy the template to the next `NNNN-title.md`.
2. Set `status: proposed` while the team is still deciding.
3. Set `status: accepted` or `status: rejected` when the call is made. Update `date`.
4. Link accepted ADRs from [`../architecture.md`](../architecture.md) under **Key decisions**.
5. To reverse a decision, add a new ADR and set the old record to `superseded by ADR-NNNN`. Leave the old text in place.

## Index

| ADR | Title | Status |
| --- | --- | --- |
| [0001](0001-documentation-layout-and-record-formats.md) | Documentation layout and record formats | accepted |
| [0002](0002-hybrid-indoor-navigation-graph.md) | Hybrid indoor navigation graph | accepted |
| [0003](0003-server-routing-full-navigation-payload.md) | Server routing with a full navigation payload | accepted |
| [0004](0004-versioned-published-graph-snapshots.md) | Versioned published graph snapshots | accepted |
| [0005](0005-hard-fail-routing-warn-on-imagery.md) | Hard-fail routing checks and warn on missing imagery | accepted |
| [0006](0006-in-app-floor-plan-editor.md) | In-app floor-plan editor | accepted |
| [0007](0007-current-and-next-checkpoint-imagery.md) | Load current and next checkpoint imagery | accepted |
| [0008](0008-in-process-router-snapshot-cache.md) | In-process router snapshot cache | accepted |
| [0009](0009-published-catalog-search-in-database.md) | Published catalog search in the relational database | accepted |
| [0010](0010-nextjs-on-azure-container-apps.md) | Next.js on Azure Container Apps | accepted |
| [0011](0011-azure-database-for-postgresql.md) | Azure Database for PostgreSQL | accepted |
| [0012](0012-cloudflare-r2-custom-domain-cdn.md) | Cloudflare R2 with a custom-domain CDN | accepted |
| [0013](0013-better-auth-and-resend.md) | Better Auth and Resend | accepted |
| [0014](0014-burstable-postgres-now.md) | Burstable Postgres for now | accepted |

# Agent instructions for CCNYwhere

These rules apply to every coding agent working in this repository. Follow them whenever you add or change docs, routes, modules, decisions, or releases.

The human-facing map of the docs tree is [`docs/README.md`](docs/README.md). Copy templates from [`docs/templates/`](docs/templates/). Do not invent a new doc shape when a template exists.

## Always

- Put documentation in this repository, in the paths below.
- Copy the matching template, fill every required heading, and delete `{placeholders}` and template comments.
- Keep living docs current in the same change that alters behavior.
- Record notable user-facing or operational changes under `## [Unreleased]` in [`CHANGELOG.md`](CHANGELOG.md), using [`docs/templates/changelog-entry.md`](docs/templates/changelog-entry.md).
- File and discuss bugs in GitHub Issues. Use [`docs/templates/bug-report.md`](docs/templates/bug-report.md). Do not keep a bug list in Markdown.
- Link related ADRs, issues, and docs instead of pasting the same explanation in several files.
- Name branches with the convention in [`docs/reference/branch-naming.md`](docs/reference/branch-naming.md).
- Give every new how-to, explanation, reference, runbook, and diagram page an area from [`docs/reference/docs-areas.md`](docs/reference/docs-areas.md).
- Write commit messages with [`docs/templates/commit-message.md`](docs/templates/commit-message.md) and [`docs/reference/commit-messages.md`](docs/reference/commit-messages.md).
- Open pull requests with [`docs/templates/pull-request.md`](docs/templates/pull-request.md) and [`docs/reference/pull-requests.md`](docs/reference/pull-requests.md).

## Documentation layout

| Kind | Path | Template |
| --- | --- | --- |
| Portal | `docs/README.md` | already exists; add links when you add pages |
| Architecture (living) | `docs/architecture.md` | `docs/templates/architecture.md` |
| How-to | `docs/how-to/<verb-phrase>.md` until that folder splits; then `docs/how-to/<area>/<verb-phrase>.md` | `docs/templates/how-to.md` |
| Explanation | `docs/explanation/<topic>.md` until that folder splits; then `docs/explanation/<area>/<topic>.md` | `docs/templates/explanation.md` |
| Reference | `docs/reference/<topic>.md` until that folder splits; then `docs/reference/<area>/<topic>.md` | `docs/templates/reference.md` |
| Runbook | `docs/runbooks/<failure>.md` until that folder splits; then `docs/runbooks/<area>/<failure>.md` | `docs/templates/runbook.md` |
| ADR | `docs/decisions/NNNN-title-with-dashes.md` | `docs/templates/adr.md` |
| Diagram source | `docs/diagrams/<name>.md` until that folder splits; then `docs/diagrams/<area>/<name>.md`; or inline in the owning doc | `docs/templates/diagram.md` |
| Glossary | `docs/glossary.md` | add a table row |
| HTTP contract | `/openapi.yaml` | `docs/templates/openapi.yaml` |
| Changelog | `/CHANGELOG.md` | `docs/templates/changelog-entry.md` |
| Commit message | Git commit | `docs/templates/commit-message.md` |
| Pull request | GitHub PR body; also `.github/pull_request_template.md` | `docs/templates/pull-request.md` |
| Python docstrings | in `.py` files | `docs/templates/docstring-python.md` |
| JS/TS doc comments | in `.js` / `.ts` / `.tsx` files | `docs/templates/docstring-jsdoc.md` |

When you add a page, declare its area in that folder’s `README.md` index and link it there. Follow [`docs/reference/docs-areas.md`](docs/reference/docs-areas.md): keep the kind-folder flat until the index lists two or more areas, then split that folder into `docs/<kind>/<area>/`. Do not create empty area folders.

## Formatting standards

- Write Markdown with ATX headings (`#`, `##`, `###`). One `#` title per file.
- Use ISO dates: `YYYY-MM-DD`.
- Use fenced code blocks with a language tag.
- Prefer Mermaid for diagrams. Keep the text source in Git. Update the diagram in the same change as the structure it shows.
- Use C4 for system structure: Context, then Container, then Component only when needed.
- Do not paste large generated dumps into living docs. Link the source of truth (`openapi.yaml`, code, Issues).

## HTTP routes and OpenAPI

When you create, change, or remove an HTTP route:

1. If `/openapi.yaml` does not exist, create it from [`docs/templates/openapi.yaml`](docs/templates/openapi.yaml).
2. Update `/openapi.yaml` in the same change as the route.
3. Give every operation a unique `operationId`, a `summary`, parameters or a request body, and every status code the handler can return.
4. Put reusable request and response shapes in `components.schemas` and point at them with `$ref`.
5. Keep `info.version` aligned with the project version in `CHANGELOG.md` when you ship.
6. Treat `/openapi.yaml` as the HTTP contract. Handler code and the YAML must describe the same paths, fields, and status codes.

Do not add a route that is missing from `/openapi.yaml`. Do not document a path in YAML that the server does not implement.

## Docstrings and module docs

Public modules, exported functions, classes, and methods need documentation in source.

**Python:** follow [`docs/templates/docstring-python.md`](docs/templates/docstring-python.md) and PEP 257.

- Module docstring as the first statement in the file.
- `"""triple double quotes"""`.
- First line is an imperative summary ending in a period.
- Use `Args`, `Returns`, `Raises` when they apply.
- Types live in annotations; the docstring explains meaning.

**JavaScript / TypeScript:** follow [`docs/templates/docstring-jsdoc.md`](docs/templates/docstring-jsdoc.md).

- File-level comment for the module.
- `/** ... */` on exported symbols.
- First line is an imperative summary.
- Use `@param`, `@returns`, and `@throws` when they apply.

If the stack uses another language, use that language’s standard doc comments with the same content: summary, inputs, outputs, errors.

Skip comments that only repeat the symbol name.

## ADRs

Read [`docs/decisions/README.md`](docs/decisions/README.md) before writing a decision record.

- Copy [`docs/templates/adr.md`](docs/templates/adr.md).
- Name the file `docs/decisions/NNNN-short-title-with-dashes.md` with the next unused number.
- Include the required front matter: `status`, `date`, `decision-makers`.
- Include the required headings: Context and Problem Statement, Considered Options, Decision Outcome, Consequences.
- Use `status` values only from: `proposed`, `accepted`, `rejected`, `deprecated`, `superseded by ADR-NNNN`.
- After acceptance, do not rewrite the outcome. A reversal is a new ADR; mark the old one `superseded by ADR-NNNN`.
- Add accepted ADRs to the index in `docs/decisions/README.md` and to **Key decisions** in `docs/architecture.md`.

Write an ADR when the change picks a lasting technology, boundary, data model, or contract. Skip an ADR for a local rename or a small bug fix.

## Changelog

- Keep [`CHANGELOG.md`](CHANGELOG.md) in Keep a Changelog form.
- Latest section first. Keep an `## [Unreleased]` section at the top.
- Group bullets under Added, Changed, Deprecated, Removed, Fixed, Security.
- Write for people. Do not paste `git log`.
- On release, move Unreleased items under `## [X.Y.Z] - YYYY-MM-DD` and follow Semantic Versioning.

## Branch names

Follow [`docs/reference/branch-naming.md`](docs/reference/branch-naming.md).

- Pattern: `<type>/<area>/<issue>-<short-description>`
- Types: `feat`, `fix`, `docs`, `chore`, `refactor`
- Areas: `maps`, `routing`, `ui`, `api`, `data`, `docs`, `ops`
- Lowercase, dashes, GitHub Issue number when a ticket exists
- Do not put a person's name in the branch
- Work on a named branch; merge to `main` through a pull request

## Commit messages

Follow [`docs/reference/commit-messages.md`](docs/reference/commit-messages.md). Copy [`docs/templates/commit-message.md`](docs/templates/commit-message.md).

- Pattern: `<type>(<area>): <short summary>`
- Types: `feat`, `fix`, `docs`, `chore`, `refactor`
- Area: `maps`, `routing`, `ui`, `api`, `data`, `docs`, `ops`
- Imperative summary, lowercase, no trailing period
- Use `Fixes #<issue>` when the commit closes a GitHub Issue
- Do not paste the commit log into `CHANGELOG.md`

## Pull requests

Follow [`docs/reference/pull-requests.md`](docs/reference/pull-requests.md). Fill [`.github/pull_request_template.md`](.github/pull_request_template.md).

- Title: `<type>(<area>): <short summary>`
- Body headings: Summary, Area, Related, Checklist
- Target `main` from a branch named with the branch convention
- Link the GitHub Issue in the body when a ticket exists

## Architecture doc

When components, data stores, integrations, or deployment change, update [`docs/architecture.md`](docs/architecture.md) in the same change. Keep the Context diagram accurate. Add a Container diagram when deployable units exist.

## What not to do

- Do not add empty placeholder pages beyond the folder READMEs already in the tree.
- Do not store secrets, credentials, or private campus data in docs.
- Do not edit files in `docs/templates/` except to improve a template.
- Do not change accepted ADR outcomes in place.

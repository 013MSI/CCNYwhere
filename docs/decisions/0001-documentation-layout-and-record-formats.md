---
status: accepted
date: 2026-12-25
decision-makers: CCNYwhere maintainers
consulted: none
informed: contributors and coding agents
---

# Documentation layout and record formats

## Context and Problem Statement

CCNYwhere needs one place for project docs, API contracts, decisions, and change history so contributors and coding agents write the same kinds of files in the same shapes. How should documentation, ADRs, the HTTP contract, module docs, and bug records be stored?

## Decision Drivers

* Docs should live in Git next to the code and be reviewable in pull requests.
* Each kind of document should have one home and one template.
* Diagrams and API contracts should be diffable text.
* Bug tracking needs status, discussion, and a stable id.

## Considered Options

* Keep docs as code in this repository, with Markdown, Mermaid, OpenAPI YAML, and GitHub Issues.
* Keep long-form docs and diagrams in an external wiki or slide tool.
* Put API details only in code comments, with no OpenAPI file.

## Decision Outcome

Chosen option: "Keep docs as code in this repository, with Markdown, Mermaid, OpenAPI YAML, and GitHub Issues.", because it keeps the record next to the change that would otherwise make it stale, and because GitHub can render Markdown and Mermaid without extra tooling.

### Consequences

* Good, because contributors can find docs, ADRs, and the changelog in the same clone as the code.
* Good, because agents can copy templates from `docs/templates/` and follow `AGENTS.md`.
* Bad, because someone must update the living docs in the same change that alters behavior.
* Bad, because GitHub Issues are tied to GitHub; the bug template still lives in the repo so the report shape stays portable.

### Confirmation

* New docs copy a file from `docs/templates/`.
* New ADRs match `docs/decisions/README.md` and `docs/templates/adr.md`.
* The first HTTP route adds or updates `/openapi.yaml`.
* Public modules include docstrings in the format for that language.
* Notable changes appear under `Unreleased` in `CHANGELOG.md`.

## Pros and Cons of the Options

### Docs as code in this repository

Markdown, Mermaid, OpenAPI YAML, GitHub Issues.

* Good, because pull requests can show doc diffs with the code.
* Good, because templates make agent output consistent.
* Bad, because living docs go stale if authors skip the update.

### External wiki or slide tool

* Good, because some editors are friendlier for free-form notes.
* Bad, because the wiki drifts from the code and is harder to review with a pull request.

### API details only in code comments

* Good, because there is one fewer file.
* Bad, because clients and docs tools need a language-agnostic contract.

## More Information

* Portal: [`docs/README.md`](../README.md)
* ADR standard: [`docs/decisions/README.md`](README.md)
* Agent rules: [`AGENTS.md`](../../AGENTS.md)
* Changelog format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
* ADR format: [MADR](https://adr.github.io/madr/)

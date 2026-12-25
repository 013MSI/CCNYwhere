# Templates

Copy a template into the matching docs folder. Do not edit the files in this directory except to improve the template itself.

| Template | Copy to | Use when |
| --- | --- | --- |
| [`adr.md`](adr.md) | `docs/decisions/NNNN-title.md` | Recording one architecture or design decision |
| [`architecture.md`](architecture.md) | `docs/architecture.md` | Rebuilding the living system map from scratch |
| [`how-to.md`](how-to.md) | `docs/how-to/<verb-phrase>.md`, or `docs/how-to/<area>/` after that folder splits | Writing a task guide |
| [`explanation.md`](explanation.md) | `docs/explanation/<topic>.md`, or `docs/explanation/<area>/` after that folder splits | Explaining why something works this way |
| [`reference.md`](reference.md) | `docs/reference/<topic>.md`, or `docs/reference/<area>/` after that folder splits | Writing a lookup page |
| [`runbook.md`](runbook.md) | `docs/runbooks/<failure>.md`, or `docs/runbooks/<area>/` after that folder splits | Writing an operational playbook |
| [`diagram.md`](diagram.md) | `docs/diagrams/<name>.md`, or `docs/diagrams/<area>/` after that folder splits | Storing diagram source as its own file |
| [`openapi.yaml`](openapi.yaml) | `/openapi.yaml` | Creating or extending the HTTP API contract |
| [`changelog-entry.md`](changelog-entry.md) | `CHANGELOG.md` under `Unreleased` or a version | Recording a notable change |
| [`docstring-python.md`](docstring-python.md) | Python modules | Writing Python docstrings |
| [`docstring-jsdoc.md`](docstring-jsdoc.md) | JS/TS modules | Writing JSDoc / TSDoc comments |
| [`bug-report.md`](bug-report.md) | GitHub Issue | Filing a bug |
| [`commit-message.md`](commit-message.md) | Git commit message | Writing a commit |
| [`pull-request.md`](pull-request.md) | GitHub pull request body | Opening a pull request |

Replace every `{placeholder}`. Delete template comments before committing the copy.

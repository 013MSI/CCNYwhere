# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Preview same-floor and multi-floor routes with directional arrows, landmark directions and configurable stair and elevator stops. See [route setup](docs/how-to/build-a-walkthrough-review.md#preview-routes-across-floors).

- Local walkthrough processing and an offline editor for reviewing sparse scans and correcting labels in 2D and 3D. See the [workflow](docs/how-to/build-a-walkthrough-review.md).

- Documentation tree under `docs/`, with a portal, Diátaxis-style folders, diagram source, and templates for every doc type.
- ADR process and ADR-0001 recording the documentation layout and record formats.
- `AGENTS.md` so coding agents follow the templates, OpenAPI route rule, docstring formats, and ADR shape.
- This changelog.
- Branch naming convention: `<type>/<area>/<issue>-<short-description>`, documented in `docs/reference/branch-naming.md` and enforced in `AGENTS.md`.
- Docs area growth rule: kind-folders stay flat and index each page’s area; a folder splits into area subfolders only after it holds two or more areas.
- `.gitignore` for local env files, OS junk, editor state, and `.cursor/`.
- Conventional Commit message standard and template, aligned with branch types and areas.
- Pull request template and standard for titles, bodies, and merges into `main`.

## [0.1.0] - 2026-12-25

### Added

- Project README describing CCNYwhere.
- MIT license.

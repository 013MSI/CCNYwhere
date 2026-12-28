# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Documentation tree under `docs/`, with a portal, Diátaxis-style folders, diagram source, and templates for every doc type.
- ADR process and ADR-0001 recording the documentation layout and record formats.
- `AGENTS.md` so coding agents follow the templates, OpenAPI route rule, docstring formats, and ADR shape.
- This changelog.
- Branch naming convention: `<type>/<area>/<issue>-<short-description>`, documented in `docs/reference/branch-naming.md` and enforced in `AGENTS.md`.
- Docs area growth rule: kind-folders stay flat and index each page’s area; a folder splits into area subfolders only after it holds two or more areas.
- `.gitignore` for local env files, OS junk, editor state, and `.cursor/`.
- Conventional Commit message standard and template, aligned with branch types and areas.
- Pull request template and standard for titles, bodies, and merges into `main`.
- Product vision page describing the intended CCNYwhere student experience, including the first walking-level slice.
- Product baseline page listing locked product decisions and open questions for later constraints.
- Product constraints page recording the campus-peak student target, concurrent-user ranges, and related reliability and product limits.
- Indoor-navigation design page and ADRs 0002 through 0009 for the hybrid graph, routing contract, published snapshots, authoring, imagery delivery, router cache, and catalog search.
- Whole-project stack recorded in architecture and ADRs 0010 through 0014: Next.js on Azure Container Apps, Azure Database for PostgreSQL on Burstable for now, Cloudflare R2 with a custom-domain CDN, Better Auth, and Resend.
- System architecture and request-lifecycle diagrams covering containers, student navigation, signed-in contributions, and publish.

### Changed

- Redrew the architecture and navigation diagrams, including a room walkthrough and separate views of sign-in, place cards, and photo review.
- Product vision now includes place cards, student reviews and photos, first-class office destinations, and hold-for-review moderation.
- Product vision now includes simple accounts, three route-start options, accessible routes, classroom places, club-leader event submissions, and mobile web as the first client.
- Product docs now include a student preference for elevator or escalator when a building has both.
- Explanation docs now split into `maps` and `routing` areas.
- Navigation design now includes the route lifecycle: what data moves between client, search, router, snapshot cache, and object storage, and when.

## [0.1.0] - 2026-12-25

### Added

- Project README describing CCNYwhere.
- MIT license.

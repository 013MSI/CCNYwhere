# Changelog entry

Add notable changes under `## [Unreleased]` in `/CHANGELOG.md`. Use only the headings that apply. Write for people, one bullet per notable change. Link GitHub Issues as `(#12)` when a ticket exists.

```markdown
### Added
- {New user-facing or contributor-facing capability}.

### Changed
- {Change to existing behavior}.

### Deprecated
- {Feature that still works but will be removed}.

### Removed
- {Feature that no longer exists}.

### Fixed
- {Bug fix}. (#12)

### Security
- {Vulnerability fix or security-relevant change}.
```

When you ship a version:

1. Rename `Unreleased` items into `## [X.Y.Z] - YYYY-MM-DD`.
2. Put a fresh empty `## [Unreleased]` section back at the top.
3. Use Semantic Versioning: breaking = MAJOR, feature = MINOR, fix = PATCH.

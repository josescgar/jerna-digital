---
name: make-release
description: Publish a GitHub release summarising everything merged to main since the last one.
disable-model-invocation: true
argument-hint: '[version]'
---

# Make Release

Merging to `main` already deploys the site, so a release is a changelog entry. This skill never merges, deploys or deletes branches.

Use `gh api` as shown: other `gh` commands are not available in Claude cloud sessions.

## 1. Collect the changes

```bash
gh api repos/josescgar/jerna-digital/releases/latest --jq .tag_name
gh api repos/josescgar/jerna-digital/commits/main --jq .sha
gh api repos/josescgar/jerna-digital/compare/<last-tag>...<sha> --jq '.commits[].commit.message'
```

Use that SHA for the rest of the release. Read the pull requests behind the commits when the messages are not enough.

- If nothing was merged since the last tag, say so and stop.
- Check that CI passed for the SHA. If it failed or is still running, say so and stop:

```bash
gh api repos/josescgar/jerna-digital/commits/<sha>/check-runs --jq '.check_runs[] | [.name, .status, .conclusion] | @tsv'
```

## 2. Choose the version

Use the version given as an argument (`vX.Y.Z`). Otherwise take the highest bump that applies:

- **Major:** a redesign, or a page or URL removed without a redirect
- **Minor:** a new page, section or feature
- **Patch:** fixes, copy changes, dependencies and tooling

## 3. Write the notes

- Describe what changed for a visitor or maintainer, not how it was implemented
- One line per change, with the pull request number
- Combine dependency updates into one line
- Leave out empty categories

```markdown
## What's Changed

### Added

### Changed

### Fixed

### Removed

### Security

### Chore

**Full Changelog**: https://github.com/josescgar/jerna-digital/compare/<last-tag>...<version>
```

## 4. Confirm and publish

Show the version and the notes together and wait for approval. Then save the notes to a temporary file outside the repository and run:

```bash
gh api repos/josescgar/jerna-digital/releases \
  -f tag_name=<version> \
  -f target_commitish=<sha> \
  -f name=<version> \
  -F body=@<notes-file> \
  --jq .html_url
```

Reply with the release URL.

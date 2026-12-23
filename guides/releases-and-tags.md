# Releases, tags and the changelog

A **tag** is a name for one commit, such as `v0.1.0`. A **GitHub release** is a page built on a tag, with notes written
for people. The **changelog** is a file in the repository that lists every release's changes.

## Version numbers

Semantic versioning: `MAJOR.MINOR.PATCH`, with a `v` in front by convention.

| Change | Example |
|---|---|
| The first release you show people | `v0.1.0` |
| Only fixes | `v0.1.0` -> `v0.1.1` |
| Something new, nothing broken | `v0.1.1` -> `v0.2.0` |
| A change that breaks how people use it | `v0.2.0` -> `v1.0.0` (before 1.0.0, anything may still change) |

## Before the release: the changelog

Through a pull request (main is protected), move the entries under **Unreleased** in CHANGELOG.md to a new heading:
`## [0.1.0] - 2026-12-15` (today's date, written year-month-day), and leave an empty Unreleased section at the top.
Headings inside a version: **Added**, **Changed**, **Fixed**, **Removed**. Newest version first.

## Make the release

Do one of these, after the changelog pull request is merged:

**A. Tag on your computer (an annotated tag keeps who, when and why):**

```
git switch main
git pull
git tag -a v0.1.0 -m "First release: hours page, last-token time, dark mode"
git push origin v0.1.0
```

Then on GitHub: **Releases > Draft a new release**, choose the tag `v0.1.0`.

**B. Tag on GitHub:** **Releases > Draft a new release > Choose a tag**, type `v0.1.0`, pick **Create new tag on
publish**, target `main`.

Either way:

1. **Release title:** `v0.1.0: the canteen page`.
2. Click **Generate release notes**. GitHub lists the merged pull requests and contributors.
3. Above that list, write the part for people (`templates/release-notes.md`): what is new for the canteen, what was
   fixed, anything known to be missing, and thanks to your reviewer.
4. **Publish release**.

`tools/check-repo.mjs` looks for a tag like `v0.1.0` (run `git fetch --tags` first if you tagged on GitHub), and with
`--online` for a published release with real notes.

## Mistakes

- **Wrong commit tagged, not published yet:** `git tag -d v0.1.0` and `git push origin --delete v0.1.0`, then tag again.
- **Already published:** do not move the tag; people may have downloaded it. Release `v0.1.1` with the fix.

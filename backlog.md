# Backlog: Banyan Court Canteen

Six small changes the canteen has asked for. Each one is **one branch and one pull request**. Do them in this order:
item 1 first (so every later pull request uses the template), then any order, then the conflict practice, then the
release. You need at least three merged pull requests besides the conflict practice; all six take about an hour and make
a stronger submission.

---

## 1. Add a pull request template

- **Branch:** `chore/pr-template`
- **Change:** copy `templates/pull_request_template.md` from the pack to `.github/pull_request_template.md`.
- **Done when:** the next pull request you open starts with the template's headings.
- **Commit message idea:** `Add a pull request template`

## 2. Fix the Tuesday typo

- **Branch:** `fix/tuesday-typo`
- **Change:** the hours table in `public/index.html` says "Tuesay".
- **Done when:** the table says Tuesday, and nothing else on the page moved.
- **Commit message idea:** `Fix the spelling of Tuesday in the hours table`

## 3. Show the last-token time

- **Branch:** `feature/closing-notice`
- **Change:** the kitchen stops taking orders 15 minutes before closing. Add a line under the hours table:
  "Last tokens 15 minutes before closing (17:15 on weekdays, 13:45 on Saturday)."
- **Done when:** the line is visible on a phone-sized screen and the times match the table.
- **Commit message idea:** `Show the last-token time under the hours table`

## 4. Dark mode

- **Branch:** `feature/dark-mode`
- **Change:** in `public/styles.css`, add a `@media (prefers-color-scheme: dark)` block that changes the colour
  variables in `:root` (dark paper, light ink, a lighter accent). Only the variables need to change.
- **Done when:** switching your computer or phone to dark mode turns the page dark, and all text is still easy to read.
  Put before-and-after screenshots in the pull request.
- **Commit message idea:** `Follow the device's dark mode setting`

## 5. Contributing guide

- **Branch:** `docs/contributing`
- **Change:** copy `templates/CONTRIBUTING.md` to the repository root and make it true for your repository (your merge
  method, how many approvals, who reviews). Fill in the README's "How we work" section with a short summary and a link.
- **Commit message idea:** `Add a contributing guide`

## 6. Changelog

- **Branch:** `docs/changelog`
- **Change:** copy `templates/CHANGELOG.md` to the repository root and list the changes merged so far under
  "Unreleased".
- **Commit message idea:** `Start a changelog`

---

## Then: the conflict practice

Run `tools/conflict-lab.mjs` (see `guides/merge-conflicts.md`). It makes two branches, `lab/faster-counter` and
`lab/slower-counter`, that change the same line of `config/queue.json`. Open a pull request for each, merge one, resolve
the conflict on the other, and write the story in the README.

## Then: release v0.1.0

Move the "Unreleased" entries in CHANGELOG.md under `[0.1.0]` (through a pull request), then tag and publish the release
with notes (`guides/releases-and-tags.md`).

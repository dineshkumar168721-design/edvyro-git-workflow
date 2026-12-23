# Contributing to Canteen Queue

Thank you for helping. This page is the team's agreement on how changes reach `main`. Edit it so it says what your
repository really does.

## The short version

1. Branch from an up-to-date `main`.
2. Make one change per branch, in small commits with clear messages.
3. Open a pull request, fill in the template, and ask for a review.
4. Merge only when it is approved, every conversation is resolved and the checks are green.

## Branches

Name branches *type/short-name* in lower case: `feature/`, `fix/`, `docs/`, `chore/`, `test/`, `refactor/` or `ci/`,
then two to four words joined by hyphens. Example: `fix/tuesday-typo`. Delete a branch once it is merged.

## Commits

- Subject in the imperative ("Add", "Fix"), 72 characters at most, no full stop.
- A body after a blank line when the reason is not obvious.
- Never commit `.env` files, passwords, tokens or keys.

## Pull requests

- One backlog item per pull request; describe what, why and how to check it.
- `main` is protected by a ruleset: pull requests only, no force pushes, no deletion.
- Approvals needed: **_1 or 0: write what your ruleset says_**. Reviewer: **_who reviews_**.
- Merge method: **Create a merge commit**, so the history keeps each branch and the commit where a conflict was resolved.

## Reviews

- Reviewers answer within one working day, read every changed line and finish with Approve, Comment or Request changes.
- Small points are labelled `nit:` and do not block the merge.
- Authors reply to every comment and resolve a conversation only once it is settled.

## Releases

- Versions follow semantic versioning (`v0.1.0`, `v0.1.1`, `v0.2.0`).
- Every merged change goes under **Unreleased** in CHANGELOG.md; a release moves those entries under its version.
- Releases are tagged on `main` and published on GitHub with notes written for people.

# The team workflow: GitHub flow

One rule makes everything else work: **main always works, and changes reach it only through a pull request.**
`diagrams/github-flow.svg` shows the whole loop on one page.

## The loop, for every change

1. Pick one item from `backlog.md`.
2. Start from an up-to-date main: `git switch main`, then `git pull`.
3. Make a branch named *type/short-name*: `git switch -c fix/tuesday-typo`.
4. Change, check in the browser, commit. Small commits with clear messages (`guides/commit-messages.md`).
5. Push the branch: `git push -u origin fix/tuesday-typo`.
6. On GitHub, click **Compare & pull request** and fill in the template.
7. Ask for a review. Answer every comment; push fixes to the same branch (the pull request updates itself).
8. Merge when it is approved and every conversation is resolved. Click **Delete branch**.
9. On your computer: `git switch main`, `git pull`, `git branch -d fix/tuesday-typo`.

## Branch names

Lower case, a type, a slash, and two to four words joined by hyphens.

| Type | For | Example |
|---|---|---|
| `feature/` | Something new for users | `feature/closing-notice` |
| `fix/` | Something broken | `fix/tuesday-typo` |
| `docs/` | README, guides, changelog | `docs/contributing` |
| `chore/` | Housekeeping: templates, settings | `chore/pr-template` |
| `test/`, `refactor/`, `ci/` | Tests, tidying, pipelines (Task 2) | `ci/add-workflow` |

`tools/check-repo.mjs` accepts feature, fix, docs, chore, test, refactor, ci, build, perf, style and lab.

## Which merge button?

| Button | What main's history shows | Can the checker count it? |
|---|---|---|
| **Create a merge commit** | Every commit of the branch, plus "Merge pull request #4 from you/feature/closing-notice" | Yes, with the branch name |
| **Squash and merge** | One commit per pull request: "Show the last-token time (#4)" | Yes, without the branch name |
| **Rebase and merge** | The branch's commits, with no pull request number | No: run the checker with `--online` |

Use **Create a merge commit** for this task. It keeps the branch names, and the conflict practice needs it: a squash
would hide the commit where you resolved the conflict. Write the choice in CONTRIBUTING.md.

## Keep main working

- Never commit straight to main; the ruleset refuses it (`GH013`).
- One backlog item per pull request. Under 200 changed lines is easy to review well.
- Pull main before you start, and merge main into a branch that has lived for more than a day.
- Delete merged branches. A branch list full of old work hides the live work.

## Working alone?

The task is about team habits, and you can still practise them on your own:

- Ask a classmate, a friend or your mentor to review. Anyone with a GitHub account can comment on a pull request in a
  public repository. Add them as a collaborator (Settings > Collaborators) if their approval should count.
- If nobody is free for one pull request, review it yourself before merging: read the **Files changed** tab line by
  line and leave a comment saying what you checked. Write "self-review" in your record; do not pretend otherwise.

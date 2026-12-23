# Commit messages that help

Six months from now, someone will run `git log` to find out why a line changed. Write for them.

## The rules

1. **Subject: what the commit does**, starting with a verb in the imperative: Add, Fix, Show, Remove, Rename.
   Test: it should finish the sentence "If applied, this commit will ...".
2. **72 characters at most** (50 is ideal), and no full stop at the end.
3. **A blank line, then a body** when the reason is not obvious: what was wrong, and why you fixed it this way.
4. **One change per commit.** "and" in a subject often means two commits.

## Before and after

| Before | After |
|---|---|
| `changes` | `Show the closing time under the hours table` |
| `fix` | `Fix the hours table overflowing on small phones` |
| `Updated index.html` | `Link the stylesheet with a relative path` |
| `final version 2` | `Shorten the welcome text to one sentence` |
| `Added colours and fixed footer and typo` | Three commits: `Lighten the accent colour`, `Move the footer note under the table`, `Fix the spelling of Wednesday` |

A message with a body:

```
Show the last-token time under the hours table

The kitchen stops taking orders 15 minutes before closing, and students
kept arriving at 17:25 expecting a thali. The times follow the table, so
the line needs changing if the hours change.
```

Prefixes such as `feat:`, `fix:` and `docs:` (Conventional Commits) are fine if the whole team uses them. The checker
accepts both styles.

## Fixing a message

- **Not pushed yet:** `git commit --amend -m "Better message"`.
- **Pushed on your own branch:** leave it, or rewrite with `git rebase -i` and `git push --force-with-lease` if you know
  how. Never on main.
- **Already on main:** leave it. Write the next one well.

Practise on the **Commit messages** sheet of `git-workflow-record.xlsx`: five real-looking bad messages to rewrite.

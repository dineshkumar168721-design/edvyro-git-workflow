# Git in one page

Git keeps the history of a folder: every saved change (a **commit**) with who made it, when and why. GitHub keeps a copy
online, where teammates read each change before it reaches `main`.

## Set up once

1. Install Git from git-scm.com. On Windows, Git for Windows also installs **Git Credential Manager**, which signs you
   in to GitHub through the browser. Check with `git --version` (2.38 or newer, for the checker's conflict check).
2. Tell Git who you are. Use your GitHub email address, or the private `...@users.noreply.github.com` address GitHub
   shows under Settings > Emails if you would rather not publish your own:

   ```
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   ```
3. Make `main` the first branch of every new repository: `git config --global init.defaultBranch main`
4. Windows only, so line endings stay tidy: `git config --global core.autocrlf true`
5. Sign in to GitHub. The first `git push` opens a browser window (Git Credential Manager), or run `gh auth login` with
   GitHub's command-line tool. GitHub does not accept your account password for Git. Never paste a token into a command,
   a file, a remote address or a chat.

## Start the repository

1. On GitHub: **New repository**, name `canteen-queue`, **Public**, and tick nothing (no README, .gitignore or licence:
   you bring your own).
2. Copy the pack's `repo-starter` folder somewhere outside the pack and rename it `canteen-queue`. Then, inside it:

   ```
   git init
   git add .
   git commit -m "Add the canteen information page and queue settings"
   git remote add origin https://github.com/YOUR-NAME/canteen-queue.git
   git push -u origin main
   ```
3. Refresh the GitHub page: your files are there. Now protect `main` (`guides/protect-main.md`) **before** the first
   pull request.

## The commands you will use

| Command | What it does |
|---|---|
| `git status` | What changed, what is staged, which branch you are on. Run it often. |
| `git switch main` then `git pull` | Go to main and bring in what was merged on GitHub. |
| `git switch -c fix/tuesday-typo` | Make a new branch from where you are and move to it. |
| `git add public/index.html` | Put a change in the next commit ("stage" it). |
| `git commit -m "Fix the spelling of Tuesday"` | Save the staged changes with a message. |
| `git push -u origin fix/tuesday-typo` | Send the branch to GitHub (`-u` only the first time). |
| `git log --oneline --graph --all` | A picture of the history: branches, merges and tags. |
| `git diff` and `git diff --staged` | Exactly what changed, before and after staging. |
| `git fetch --all --tags` | Download what is new on GitHub without changing your files. |
| `git merge origin/main` | Bring main's new commits into the branch you are on. |
| `git branch -d fix/tuesday-typo` | Delete a branch that has been merged. |
| `git tag -a v0.1.0 -m "..."` | Name a commit as a release (see `guides/releases-and-tags.md`). |

## Undo, safely

| I want to... | Run | Fine after a push? |
|---|---|---|
| Throw away my changes to a file (not committed) | `git restore public/index.html` | Yes: it only touches your copy |
| Take a file out of the next commit | `git restore --staged public/index.html` | Yes |
| Fix the message of my last commit | `git commit --amend -m "Better message"` | Only before you push |
| Undo a commit that is already on GitHub | `git revert <commit>` | Yes: it adds a new commit that undoes it |
| I committed on main by mistake (not pushed yet) | `git branch feature/my-change`, then `git reset --hard origin/main`, then `git switch feature/my-change` | Check `git status` is clean first |

Never force-push `main` (your ruleset blocks it anyway). On your own branch, after rewriting it, use
`git push --force-with-lease`, which refuses if someone else pushed in the meantime.

## If Git says...

| Message | Meaning and fix |
|---|---|
| `Author identity unknown` | Do step 2 of "Set up once". |
| `src refspec main does not match any` | Nothing committed yet, or the branch is called master: `git branch -m master main`. |
| `rejected ... (fetch first)` | GitHub has commits you do not have: `git pull`, then push again. |
| `GH013: Repository rule violations found` | Main is protected (good). Push a branch and open a pull request. |
| `CONFLICT (content): Merge conflict in ...` | See `guides/merge-conflicts.md`. To back out: `git merge --abort`. |
| A password prompt, or `Permission denied` | Sign in again: Git Credential Manager in the browser, or `gh auth login`. |

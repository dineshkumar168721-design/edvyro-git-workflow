# Protect main with a ruleset

A ruleset tells GitHub what may happen to a branch. Yours says: nobody, not even you, puts a change on `main` without a
pull request, and nobody deletes or rewrites `main`. On a free account, rulesets work on **public** repositories, which
is what this task asks for.

## Create it (3 minutes)

1. In your repository: **Settings > Rules > Rulesets > New ruleset > New branch ruleset**.
2. **Ruleset name:** `protect main`. **Enforcement status:** Active.
3. **Bypass list:** leave it empty. A ruleset applies to admins as well, so you will use pull requests too. That is
   the point.
4. **Target branches:** Add target > **Include default branch**.
5. **Branch rules:** keep **Restrict deletions** and **Block force pushes** ticked, and tick
   **Require a pull request before merging**. Under it:
   - **Required approvals:** 1 if a collaborator reviews your work; 0 if you work alone. GitHub never lets you approve
     your own pull request, so 1 with no collaborator would lock you out.
   - **Require conversation resolution before merging:** tick it. Every review comment must be answered and resolved
     before the merge button works.
   - Leave **Require status checks to pass** for Task 2.
6. Click **Create**. Take a screenshot of the ruleset page for your record.

Older guides use **Settings > Branches > Branch protection rules**. They do the same job; the checker reads both.

## Test it

1. On your computer, on main, make a small commit (add a blank line to README.md) and run `git push`.
2. GitHub must refuse with a message that starts `remote: error: GH013: Repository rule violations found for
   refs/heads/main` and says changes must be made through a pull request. Screenshot it.
3. Undo the test commit: `git status` (nothing uncommitted), then `git reset --hard origin/main`.

If the push went through, the ruleset is not active or does not target main: open it again and check steps 2 and 4.

## Check it from the command line

`node tools/check-repo.mjs path/to/canteen-queue --online` asks GitHub and prints **PASS Main is protected** with the
number of approvals your ruleset needs.

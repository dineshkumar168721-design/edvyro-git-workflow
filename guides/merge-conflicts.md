# Merge conflicts: make one on purpose, then resolve it

A conflict happens when two branches change the same lines in different ways. Git cannot know which change is right,
so it stops and asks a person. That is a question for the team, not just for Git.

## 1. Set it up (5 minutes)

1. Merge your open pull requests first. Then make sure main is up to date and clean:
   `git switch main`, `git pull`, and `git status` says "nothing to commit, working tree clean".
2. From the pack folder, run the lab on your repository:

   ```
   node tools/conflict-lab.mjs path/to/canteen-queue
   ```

   It makes two branches from main and commits once on each, changing the same line of `config/queue.json`:
   - `lab/faster-counter`: `"averageServiceSeconds": 75` ("two counters are open at lunch")
   - `lab/slower-counter`: `"averageServiceSeconds": 120` ("the new thali takes longer to serve")

   Then it goes back to main. It never pushes and never touches GitHub.
3. Push both branches and open a pull request for each:

   ```
   git push -u origin lab/faster-counter
   git push -u origin lab/slower-counter
   ```
4. Review and merge **faster-counter** first, with **Create a merge commit**.
5. Open the slower-counter pull request. GitHub now says **This branch has conflicts that must be resolved**.

## 2a. Resolve it on GitHub

Click **Resolve conflicts**. The editor shows the clash between markers:

```
<<<<<<< lab/slower-counter
  "averageServiceSeconds": 120,
=======
  "averageServiceSeconds": 75,
>>>>>>> main
```

The top half is your branch; the bottom half is what main has now. Decide the real value with your reviewer (both
reasons are true: what should the queue assume?). Edit the lines so only the agreed line is left, delete the three
marker lines, then **Mark as resolved** and **Commit merge**. GitHub adds a merge commit to the branch.

## 2b. Or resolve it on your computer

```
git switch lab/slower-counter
git fetch origin
git merge origin/main
```

Git answers `CONFLICT (content): Merge conflict in config/queue.json`. Open the file: here the markers say `HEAD` (your
branch) and `origin/main`. VS Code offers **Accept Current
Change** (your branch), **Accept Incoming Change** (main) and **Accept Both**; or edit by hand. Then:

```
git add config/queue.json
git commit
git push
```

`git commit` with no message opens Git's own merge message; keep it. Changed your mind? `git merge --abort` puts
everything back as it was before the merge.

## 3. Check before you merge

The file must still be valid JSON. In the repository folder:

```
node -e "JSON.parse(require('fs').readFileSync('config/queue.json', 'utf8')); console.log('valid JSON')"
```

Then ask for a review and merge with **Create a merge commit**. `tools/check-repo.mjs` should now print
**PASS Resolved merge conflict** and name the file.

## 4. Write the story

In the README, under **Merge conflict story**, write five to eight sentences: the two branches and what each wanted
(and why), what Git or GitHub showed you, what you decided and who agreed, how you checked the result, and one habit
that would have avoided the clash (for example: agree shared settings in an issue before anyone edits them).

## If it goes wrong

| Problem | Fix |
|---|---|
| "the lab branches already exist" | `git branch -D lab/faster-counter lab/slower-counter`, delete them on GitHub too, run again. |
| "there are uncommitted changes" | Commit them on a branch, or `git restore` them, then run again. |
| Git asks who you are | Run `git config --global user.name "Your Name"` and `git config --global user.email "you@example.com"`, then run the lab again (it has already removed its half-made branches). |
| **Resolve conflicts** is greyed out | The clash is too complex for the web editor: use 2b. |
| You merged slower-counter first | Fine: now faster-counter has the conflict. Same steps. |
| No conflict at all | Someone already changed that line on main. Delete the lab branches and run the lab again. |
| You rebased instead of merging | Also a valid way. The checker cannot see it; say so in the README story. |

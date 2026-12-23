# How to submit Task 1

Submit **one link**: your public GitHub repository, for example `https://github.com/your-name/canteen-queue`.

The reviewer will look for:

1. **README.md** with the four sections filled in: Run it, How we work, Merge conflict story, Releases.
2. **.gitignore** (node_modules, .env, editor and system files).
3. **main protected by a ruleset**: pull requests required, force pushes and deletion blocked. Put the screenshot of
   the ruleset page and of the `GH013` refusal in `docs/screenshots/`.
4. **At least three merged pull requests** (besides the conflict practice), each with a real description and a review
   or comment, from branches named *type/short-name*.
5. **The conflict**: a merge in the history where you resolved it, and the story in the README.
6. **The pull request template** in `.github/pull_request_template.md`, and a CONTRIBUTING.md.
7. **A release**: a `v0.1.0` tag and a published GitHub release with notes written for people; CHANGELOG.md to match.
8. **Your record**: `docs/git-workflow-record.xlsx`, filled in, with the checker's table pasted in (add it through one
   last pull request).

Before you submit, run `node tools/check-repo.mjs path/to/canteen-queue --online` and fix every FAIL line. Explain any
WARN you keep in the record. Keep the repository public until your work has been reviewed.

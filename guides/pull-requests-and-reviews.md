# Pull requests and reviews

A pull request asks: "please take the commits on my branch into main." It is where the team reads a change before it
lands, so the description and the review matter as much as the code.

## Open a good pull request

- **Title:** what the change does, like a good commit subject: "Show the last-token time under the hours table".
- **Description:** the template gives you the headings. Fill each one in your own words:
  - *What this changes*: one or two sentences.
  - *Why*: the backlog item and the reason.
  - *How to check it*: steps a reviewer can follow in two minutes, and what they should see.
  - *Screenshots*: before and after, for anything visible.
- **Size:** one backlog item. A reviewer reads 50 lines carefully and skims 500.
- **Not ready yet?** Open it as a **draft** and say what is missing. Mark it ready for review when it is.
- **Ask for a review:** **Reviewers** on the right lists your collaborators. Anyone else: send them the link.

`tools/check-repo.mjs --online` warns about merged pull requests whose description is still only the template.

## Review someone's pull request

1. Open the **Files changed** tab and read every line.
2. Comment on a line with the **+** button. For a small wording fix, use **Add a suggestion**: the author can accept it
   with one click.
3. Finish with the review button at the top right (**Review changes**, or **Submit review** on newer pages) and pick
   **Comment**, **Approve** or **Request changes**, with a summary.

| Weak comment | Useful comment |
|---|---|
| "Looks good" (and nothing else) | "Checked on a phone in dark mode: the table borders are hard to see. Lighter --line?" |
| "Wrong" | "Saturday closes at 14:00, so the last tokens are at 13:45, not 13:30." |
| "Why did you do this?" | "Question: why a new class instead of the existing .note? Either is fine, just checking." |
| "Change this" | "nit: 'Last tokens' is capitalised differently in the footer. Not blocking." |

Be specific, be kind, talk about the code and not the person, and label small points `nit:` so the author knows they
are optional.

## Answer a review

- Reply to every comment, even with "Done in 3f2a1c9".
- Push fixes to the same branch; the pull request updates itself.
- Click **Resolve conversation** once a point is settled. Your ruleset blocks the merge until all are resolved.
- If you disagree, explain once with your reason and agree the next step. A call beats ten comments.

## Merge

When it is approved (if your ruleset needs it), every conversation is resolved and, from Task 2, the checks are green:
**Create a merge commit**, then **Delete branch**. On your computer: `git switch main` and `git pull`.

See `examples/example-pull-request.md` for a finished pull request with its review.

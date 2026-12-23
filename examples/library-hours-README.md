# Library Hours

> **Example only.** A finished README for a different project (Kadamba College Library), to show the level expected.
> Write your own for Canteen Queue; do not copy these sentences.

Shows the reading room's opening hours and the exam-week extended hours, so students stop phoning the front desk.

## Run it

Open `public/index.html` in a browser. Nothing to install. To check on a phone-sized screen, open the browser's
developer tools and pick a phone in the device toolbar.

## How we work

- `main` is protected by a ruleset: changes arrive only through pull requests, with one approval, and force pushes and
  deletion are blocked.
- Branches are named *type/short-name* (`feature/exam-week-banner`, `fix/saturday-time`).
- Every pull request uses the template, is reviewed by Ishaan or Farida, and is merged with **Create a merge commit**.
- The details are in [CONTRIBUTING.md](CONTRIBUTING.md).

## Merge conflict story

Two of us changed the Saturday closing time on the same afternoon. `fix/saturday-time` set it to 13:00 because the notice
board said so; `feature/exam-week-banner` set it to 17:00 because exam-week Saturdays run late. The banner pull request
merged first, so GitHub reported a conflict in `public/hours.json` on the other one. We used **Resolve conflicts**: the
markers showed 13:00 from our branch and 17:00 from main. We asked the head librarian, who confirmed that 13:00 is the
normal time and 17:00 applies only in exam week, so we kept 13:00 and moved the exam-week time into the banner's own
setting. We checked the file was still valid JSON, opened the page in a browser on both a laptop and a phone, and Farida
approved the merge. Next time we will agree changes to shared settings in an issue before anyone edits them.

## Releases

Versions follow semantic versioning. Changes are listed in [CHANGELOG.md](CHANGELOG.md), and each release on GitHub has
notes for library staff. Latest: **v0.2.0**, which added the exam-week banner.

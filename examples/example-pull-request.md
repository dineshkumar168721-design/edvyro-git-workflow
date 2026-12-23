# Example pull request (Library Hours)

> **Example only.** A pull request in a different project, with its review, to show the level expected.

**Title:** Show the exam-week hours in a banner
**Branch:** `feature/exam-week-banner` into `main`

## What this changes

Adds a banner at the top of the page during exam week, with the extended hours (08:00 to 22:00), and hides it the rest
of the year.

## Why

Backlog item 4. Students phoned the front desk 40 times on the first day of last term's exam week to ask whether the
library stays open late.

## How to check it

1. Open `public/index.html`: no banner today.
2. In `public/hours.json`, set `examWeek.start` to yesterday and `examWeek.end` to tomorrow, then reload: the banner
   appears above the table, and it fits on a phone-sized screen without scrolling sideways.
3. Put the dates back.

## Screenshots

`before.png` (no banner) and `after-phone.png` (banner on a 390 px wide screen).

---

## The review

**Farida** commented on `public/hours.json`, line 12:
> Exam week ends on a Saturday, and Saturdays close at 13:00. Should the banner say 22:00 on that day too?

**Author:**
> Good catch. The banner now says "08:00 to 22:00 (Saturday 08:00 to 17:00)". Done in 7c41e2a.

**Farida** commented on `public/styles.css`, line 30:
> nit: the banner colour is close to the link colour. Not blocking.

**Author:**
> Darkened it a little and checked the contrast in the browser's tools (now 7.1 : 1). Done in 0b9d3f5.

**Farida** approved: *"Checked on my phone with the dates set to this week. Looks right."*

Both conversations were resolved, and the pull request was merged with **Create a merge commit**, then the branch was
deleted.

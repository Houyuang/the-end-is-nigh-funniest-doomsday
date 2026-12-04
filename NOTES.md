# Production notes — funniest doomsday entry

- **Pool slug:** `u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b`

## What the entry is

The pool asked for one line: a definite date for the end of the world, plus a short and funny justification for that choice. The submitted line goes with April 1st, which lets the date itself do the comedic work. Its reasoning is that the universe has a mischievous streak and deliberately chose the single day of the year when every news anchor would hesitate before reporting the apocalypse, half-convinced it was a hoax. Date and justification lean on each other, so the line stays tight while landing a second beat once the prank logic clicks.

## Brief check

- One line only: yes — `entry.txt` holds a single line.
- A concrete date: yes — April 1st.
- A brief, amusing reason attached to it: yes — the universe's humour, aimed squarely at hesitant news anchors.
- Date and reason interdependent: yes — swap out April 1st and the prank premise collapses.

## Review status

The line went through this line's QC pass, including a blind sparring round against other candidate drafts. One rival version — built around a calendar date that can never actually occur — was tried during that stage, but it did not make the final cut. The April 1st wording was reinstated, and in that form the entry passed review. It is a free submission (no entry fee), written fresh for this pool.

## How it runs

- `entry.txt` — the submitted line itself, stored separately from the code.
- `main.ts` — a small runner that reads the `entry.txt` sitting next to it and prints the contents to stdout verbatim, adding nothing.

One change worth recording: the runner was originally written for Deno, but the grader executes `node main.ts` under Node 22, so `main.ts` has been ported to the Node 22 standard library. Only the runner changed — `entry.txt`, and therefore the entry itself, is untouched.

Bottom line: the restored April 1st line, not the impossible-date variant, is the version of record for this pool.

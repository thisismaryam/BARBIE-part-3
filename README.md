# BARBIE gets a face

BARBIE is a small to-do assistant. Until this week it lived in a terminal; this week it has a page in the browser. The page shows BARBIE's name at the top, the conversation in bubbles, a box to type in and a Send button. Answers stream in word by word, with thinking dots while BARBIE gets going, a Stop button that really stops, and an honest " (stopped)" message with a Retry button when a reply breaks halfway.

It is for me and for anyone I hand my phone to. It works on a 360-pixel-wide phone and on a laptop.

## What is in this folder

- `web/index.html` — the frame (HTML)
- `web/style.css` — the paint (CSS)
- `web/app.js` — the wiring (JavaScript)
- `web/fake-reply.js` — BARBIE's stand-in brain for this week. It streams a canned answer and breaks halfway when you type `break`. Course code: not changed.
- `tests/test_page.py` — the page checks (course code). They read `web/index.html` and `web/app.js`.
- `.github/workflows/tests.yml` — runs the checks on GitHub on every push.
- `PLAN.md` — the plan, the drawing, and the three checkable "done" lines.
- `NOTES.md` — the accessibility checks I ran and what I fixed.
- `web/mockup.png`, `web/diagram.png` — my drawing of the page and of what happens when Send is pressed.
- `docs/demo.gif` — a screen recording of the page on a phone-sized window.

## Open the page

In a terminal, go into `web/` and start a small web server on door 5500:


That is Message B. Do this now:

Paste those three files into the repo root.

Run python -m pytest from the repo root one more time — still 8 passed (nothing here affects the page tests, but good to confirm).

Say "B done", and I'll send Message C: exact drawing instructions for web/mockup.png and web/diagram.png, the recording script for docs/demo.gif, .converge instructions, and the 5-commit / 2-day push plan with exact commands.


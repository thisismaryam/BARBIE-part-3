# Notes: what I checked and what I fixed

## Accessibility checks on the page

I opened the page in Chrome and used the device toolbar (the phone icon) plus the Lighthouse accessibility panel. These are the checks I ran and what I changed:

| Check | What I saw | What I fixed |
|---|---|---|
| Contrast ≥ 4.5 : 1 | Body text `#1d1b26` on `#f7f4ee` is about 15 : 1 (pass). My own bubbles: white on `#2f2a52` is about 14 : 1 (pass). BARBIE's bubbles: `#1d1b26` on white is about 15 : 1 (pass). Send button: white on `#b3261e` is about 6.3 : 1 (pass). | Nothing needed — the starter colours already met the bar; I checked them rather than changing them. |
| Buttons ≥ 24 × 24 px | The Send button was 44 px tall by the starter's padding, so already above 24 px. | Added `min-height: 44px` explicitly so it cannot shrink on any browser. |
| Keyboard Tab reaches box and button, visible focus ring | Without `:focus-visible` rules there was no outline and I could not see where focus was. | Added `button:focus-visible, input:focus-visible { outline: 3px solid #1a5fb4; outline-offset: 2px; }`. Tab now visibly moves from the box to the button. |
| Works at 360 px wide | The starter form was a row with `min-width: 12rem` on the input; at 360 px it wrapped, but the button sat alone on a line below with a gap. | Added the `@media (max-width: 30rem)` block: `form { flex-direction: column; align-items: stretch; }`. Now the label, box and button stack neatly at 360 px, and nothing pushes the page sideways. |

## What a screen reader does

`<div id="chat" aria-live="polite">` is the whole point: when the page adds a new `<p>` bubble or appends a piece of a word, a screen reader reads it aloud politely (without interrupting whatever else is being read). The `label for="message"` matching `input id="message"` means the box is announced as "Message, edit text" instead of an unnamed field.

## One test I read, in my own words

**`test_typed_words_never_become_page_code`** in `tests/test_page.py` reads `web/app.js` and asserts that the string `innerHTML` does not appear anywhere in it. If I wrote a bubble with `bubble.innerHTML = text`, then whatever I typed would be treated as HTML and could inject a tag or a script into the page. The test wants words to be shown as plain text, which is what `textContent` does — the starter already uses `textContent`, and I kept every bubble and every streamed word on `textContent`. This test would fail if I ever wrote `.innerHTML =` anywhere in `app.js`, even in a comment.

## What the course page tests can and cannot see

The eight checks read `web/index.html` and look for `innerHTML` in `app.js`. They cannot see the JavaScript working (TODOs 4–8), the CSS (TODOs 9–11), the streaming, the Stop button, the broken-stream message or the Retry button. Those I verified by hand: loading `http://localhost:5500`, sending a message, pressing Stop mid-stream, and typing `break` to see the " (stopped)" message and Retry button appear.

## Updates after testing
Fixed: Stop now ends the reply at once and shows "(stopped)" even if pressed during the thinking dots. Retry does nothing if another reply is already streaming. Enter no longer stops a reply. The thinking dots now pulse to show the page is working.
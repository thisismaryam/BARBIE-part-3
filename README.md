# BARBIE gets a face

BARBIE's chat page in the browser, for me and anyone I hand my phone to. Answers stream in word by word, with thinking dots, a Stop button, and a Retry button when a reply breaks. The replies come from a stand-in (`web/fake-reply.js`), so no API key is on the page.

![BARBIE on a phone](docs/demo.gif)

## Open the page

```
cd web
python -m http.server 5500
```

Then visit http://localhost:5500. Type `break` to see a broken reply.

## Run the checks

From the top folder:

```
python -m pytest
```

## Files

- `web/index.html`: the frame
- `web/style.css`: the paint
- `web/app.js`: the wiring
- `web/fake-reply.js`: the course's stand-in brain, unchanged
- `tests/test_page.py`: the course's page checks
- `PLAN.md`, `NOTES.md`: the plan and my checks
- `web/mockup.png`, `web/diagram.png`: the drawings
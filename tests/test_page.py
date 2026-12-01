"""BARBIE's page checks. Course code: the six checks Week 5's build asks for, written for you,
so this week you don't have to write a test from scratch. (You wrote tests in Week 1; Week 6 deck 5 adds FastAPI's
test client and fakes, and you add one page check of your own here.)

Run them from the top folder of your repo (the one that holds web/ and tests/):

    python -m pytest

Each check reads web/index.html (or web/app.js) and says which TODO to look at when it fails.
GitHub runs them too, on every push, with .github/workflows/tests.yml.

How it works, if you are curious: Python's built-in html.parser reads the page one tag at a time and calls
handle_starttag for every opening tag and handle_endtag for every closing one. The Page class below writes
down what it sees, and each test_ function checks one rule with assert. You don't need to change any of it.
"""
from html.parser import HTMLParser
from pathlib import Path

# the web/ folder next to this tests/ folder
WEB = Path(__file__).parent.parent / "web"

# tags that never have a closing tag
ALONE = {"area", "base", "br", "col", "embed", "hr", "img",
         "input", "link", "meta", "source", "track", "wbr"}


class Page(HTMLParser):
    """Reads a page and keeps a list of every tag it opened, plus any tag that never closed."""

    def __init__(self):
        super().__init__()
        # (name, attributes) for every opening tag, in order
        self.tags = []
        self.open = []      # tags opened and not closed yet
        self.problems = []  # closing tags that close nothing, or close the wrong thing

    def handle_starttag(self, name, attrs):
        self.tags.append((name, dict(attrs)))
        if name not in ALONE:
            self.open.append(name)

    def handle_startendtag(self, name, attrs):
        self.tags.append((name, dict(attrs)))
        if name not in ALONE:
            self.problems.append(
                f"<{name} /> does not close a <{name}>: write <{name}></{name}>")

    def handle_endtag(self, name):
        if name in ALONE:
            return
        if name not in self.open:
            self.problems.append(
                f"</{name}> closes nothing: there is no open <{name}>")
            return
        while self.open and self.open[-1] != name:
            self.problems.append(
                f"<{self.open.pop()}> is not closed before </{name}>")
        self.open.pop()


def read_page():
    path = WEB / "index.html"
    assert path.exists(), "web/index.html is missing: the page lives in a folder called web, next to tests"
    page = Page()
    page.feed(path.read_text(encoding="utf-8"))
    page.close()
    return page


def find(page, name):
    """Every tag called name, as a dictionary of its attributes."""
    return [attrs for tag, attrs in page.tags if tag == name]


def test_every_tag_that_opens_also_closes():
    page = read_page()
    problems = page.problems + \
        [f"<{name}> is never closed" for name in page.open]
    assert problems == [], "web/index.html: " + \
        "; ".join(problems) + \
        ". Look for a missing slash, like <h1> where </h1> belongs."


def test_page_has_a_language_and_fits_a_phone():
    page = read_page()
    html = find(page, "html")
    assert html and html[0].get(
        "lang"), 'web/index.html: the <html> tag needs a language, like <html lang="en">'
    viewport = [m for m in find(page, "meta") if m.get("name") == "viewport"]
    assert viewport and "width" in (viewport[0].get("content") or ""), (
        'web/index.html: add <meta name="viewport" content="width=device-width, initial-scale=1"> inside <head>, '
        "or a phone shrinks the whole page")


def test_exactly_one_main_heading():
    count = len(find(read_page(), "h1"))
    assert count == 1, f"TODO 1 in web/index.html: the page needs exactly one <h1> (BARBIE's name), but it has {count}."


def test_chat_log_is_read_aloud():
    logs = [d for d in find(read_page(), "div") if d.get("id") == "chat"]
    assert logs, 'TODO 2 in web/index.html: add the chat log, <div id="chat" aria-live="polite"></div>.'
    assert logs[0].get("aria-live") in ("polite", "assertive"), (
        'TODO 2 in web/index.html: the chat log needs aria-live="polite", so a screen reader reads new words aloud.')


def test_the_box_has_a_label_and_a_send_button():
    page = read_page()
    assert find(
        page, "form"), "TODO 3 in web/index.html: add a <form> that holds the label, the box and the button."
    labels = {lab.get("for") for lab in find(page, "label")}
    boxes = [i for i in find(page, "input") if i.get(
        "type", "text") in ("text", "search", "")]
    assert boxes, 'TODO 3 in web/index.html: add the box to type in, <input id="message">, inside the form.'
    assert all(b.get("id") and b.get("id") in labels for b in boxes), (
        'TODO 3 in web/index.html: every box needs a label whose for matches its id: <label for="message"> and <input id="message">.')
    assert find(
        page, "button"), "TODO 3 in web/index.html: add the Send button, <button>Send</button>, inside the form."


def test_every_picture_has_words():
    missing = [img.get("src", "?") for img in find(
        read_page(), "img") if not (img.get("alt") or "").strip()]
    assert missing == [
    ], f"web/index.html: every <img> needs alt text that says what it shows. Missing on: {missing}"


def test_page_links_its_paint_and_wiring():
    page = read_page()
    css = [lk.get("href") for lk in find(page, "link")
           if lk.get("rel") == "stylesheet"]
    js = [s.get("src") for s in find(page, "script")]
    assert "style.css" in css, 'web/index.html: link the paint inside <head>: <link rel="stylesheet" href="style.css">'
    assert "app.js" in js, 'web/index.html: load the wiring inside <head>: <script src="app.js" defer></script>'


def test_typed_words_never_become_page_code():
    js = (WEB / "app.js").read_text(encoding="utf-8")
    assert "innerHTML" not in js, (
        "web/app.js uses innerHTML. Put words someone typed on the page with textContent, "
        "so a typed <b> or <script> is shown as plain text (deck 3, plain text).")

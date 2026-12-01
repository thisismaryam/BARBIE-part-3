// BARBIE's chat page: the wiring.
// Served by: python -m http.server 5500 (inside web/, then http://localhost:5500)

const form = document.querySelector("#ask");
const box = document.querySelector("#message");
const chat = document.querySelector("#chat");
const button = form.querySelector("button");

let busy = false;     // true while a reply is streaming in
let stopped = false;  // set to true when the person presses Stop

// Adds one chat bubble and returns it so a streaming reply can grow inside it.
// textContent puts words on the page as plain text, never as page code.
function addBubble(who, words) {
  const bubble = document.createElement("p");
  bubble.className = "bubble " + who;
  bubble.textContent = words;
  chat.append(bubble);
  return bubble;
}

// Keeps the newest words in view unless the reader scrolled up.
function followNewest(wasAtBottom) {
  if (wasAtBottom) {
    chat.scrollTop = chat.scrollHeight;
  }
}
function isAtBottom() {
  return chat.scrollHeight - chat.scrollTop - chat.clientHeight < 40;
}

form.addEventListener("submit", async (event) => {
  // TODO 4: stop the browser's own submit, which would reload the page
  event.preventDefault();

  // TODO 7 part 1: while a reply streams, this button is Stop
  if (busy) {
    stopped = true;
    return;
  }

  const text = box.value.trim();
  if (text === "") {
    return;
  }

  // TODO 5: add my words as a bubble, then empty the box
  addBubble("me", text);
  box.value = "";

  await streamReply(text);
});

// Streams BARBIE's answer into a new bubble, piece by piece.
async function streamReply(text) {
  const bubble = addBubble("friday", "..."); // thinking dots until the first piece
  let first = true;
  busy = true;
  stopped = false;

  // TODO 7 part 2: Send turns into Stop while BARBIE answers
  button.textContent = "Stop";

  // TODO 8: keep the words that arrived if the stream breaks
  try {
    // TODO 6: stream the reply
    for await (const piece of fakeReply(text)) {
      if (stopped) break;
      const wasAtBottom = isAtBottom();
      if (first) {
        bubble.textContent = "";
        first = false;
      }
      bubble.textContent += piece;
      followNewest(wasAtBottom);
    }
  } catch (error) {
    const wasAtBottom = isAtBottom();
    bubble.textContent += " (stopped)";
    const retry = document.createElement("button");
    retry.type = "button";
    retry.textContent = "Retry";
    retry.addEventListener("click", () => {
      retry.remove();
      streamReply(text);
    });
    chat.append(retry);
    followNewest(wasAtBottom);
  }

  busy = false;
  button.textContent = "Send";
}
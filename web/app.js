// BARBIE's chat page: the wiring.
// Served by: python -m http.server 5500 (inside web/, then http://localhost:5500)

const form = document.querySelector("#ask");
const box = document.querySelector("#message");
const chat = document.querySelector("#chat");
const button = form.querySelector("button");

let busy = false;     // true while a reply is streaming in
let stopReply = null; // calling this ends the current reply at once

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
    stopReply();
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
  const bubble = addBubble("friday", "...");
  bubble.classList.add("waiting"); // the dots pulse until the first piece
  chat.scrollTop = chat.scrollHeight;
  let words = "";
  let stopped = false;
  busy = true;
  button.textContent = "Stop";

  // This promise finishes only when Stop is pressed.
  const stop = new Promise((resolve) => {
    stopReply = () => {
      stopped = true;
      resolve({ done: true });
    };
  });

  // Replaces what the bubble says, following it unless the reader scrolled up.
  function show(newText) {
    const wasAtBottom = isAtBottom();
    bubble.classList.remove("waiting");
    bubble.textContent = newText;
    followNewest(wasAtBottom);
  }

  try {
    const reply = fakeReply(text);
    while (true) {
      // whichever comes first: the next piece, or Stop
      const next = await Promise.race([reply.next(), stop]);
      if (stopped || next.done) break;
      words += next.value;
      show(words);
    }
    if (stopped) {
      reply.return(); // tells the stand-in to finish; no more pieces are read
      show((words + " (stopped)").trim());
    }
  } catch (error) {
    show((words + " (stopped)").trim());
    addRetry(text);
  }

  busy = false;
  button.textContent = "Send";
}

function addRetry(text) {
  const wasAtBottom = isAtBottom();
  const retry = document.createElement("button");
  retry.type = "button";
  retry.textContent = "Retry";
  retry.addEventListener("click", () => {
    if (busy) return; // one question at a time
    retry.remove();
    streamReply(text);
  });
  chat.append(retry);
  followNewest(wasAtBottom);
}

// Enter must not stop a reply by accident; only the Stop button does.
box.addEventListener("keydown", (event) => {
  if (busy && event.key === "Enter") event.preventDefault();
});
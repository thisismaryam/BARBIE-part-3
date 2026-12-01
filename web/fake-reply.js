// FRIDAY's stand-in brain for Week 5. This is course code, like a lab's pretend model: you don't need to change it.
//
// The page can't call a real model yet (the key must never travel to a phone), so fakeReply(text) pretends:
// it hands back a short answer a few words at a time, with a pause before each piece, the way a model streams.
// Next week you swap it for a call to your own server, which holds the key.
//
// Use it with "for await", which waits for each piece in turn (deck 4, "The same loop in JavaScript"):
//
//   for await (const piece of fakeReply(text)) {
//     bubble.textContent += piece;
//   }
//
// Type the word break and it fails halfway, like a dropped connection, so you can build the "stopped" message
// and the Retry button (milestone 3). The error it throws says "the stream broke".

const FAKE_PAUSE_MS = 150; // the wait before each piece, in milliseconds (1000 ms is one second)
const FAKE_FIRST_PAUSE_MS = 900; // a longer wait before the first piece: your thinking dots show during it

function fakeSleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function* fakeReply(text) {
  const answer = "You said: " + text + ". I'm FRIDAY's stand-in brain. Next week a real model answers, through your own server.";
  const words = answer.split(" ");
  await fakeSleep(FAKE_FIRST_PAUSE_MS);
  for (let i = 0; i < words.length; i++) {
    if (text.trim().toLowerCase() === "break" && i === 6) {
      throw new Error("the stream broke");
    }
    yield (i === 0 ? "" : " ") + words[i];
    await fakeSleep(FAKE_PAUSE_MS);
  }
}

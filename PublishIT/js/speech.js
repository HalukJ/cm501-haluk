// Read-aloud with the browser's own voice (Web Speech API, no server, no key).
// One utterance per paragraph, so we always know which paragraph is being read.

export const speechSupported = "speechSynthesis" in window && typeof SpeechSynthesisUtterance === "function";

// items: [{ id, text, startWord }]
// onParagraph(item)          – a paragraph starts
// onWord(item, wordInText)   – the voice reached a new word (not every voice sends this)
// onEnd(finished)            – true: read to the end, false: stopped
export function createSpeaker({ onParagraph, onWord, onEnd }) {
  let items = [];
  let position = 0;
  let rate = 1;
  let state = "idle"; // "idle" | "speaking" | "paused"

  function speakCurrent() {
    if (position >= items.length) {
      state = "idle";
      onEnd(true);
      return;
    }
    const item = items[position];
    const utterance = new SpeechSynthesisUtterance(item.text);
    utterance.lang = document.documentElement.lang || "en";
    utterance.rate = rate;
    utterance.addEventListener("start", () => onParagraph(item));
    utterance.addEventListener("boundary", (event) => {
      if (event.name === "word") onWord(item, event.charIndex);
    });
    utterance.addEventListener("end", () => {
      if (state === "idle") return; // stopped by the user
      position += 1;
      speakCurrent();
    });
    utterance.addEventListener("error", (event) => {
      if (event.error === "interrupted" || event.error === "canceled") return;
      stop();
    });
    speechSynthesis.speak(utterance);
  }

  function stop() {
    const wasActive = state !== "idle";
    state = "idle";
    speechSynthesis.cancel();
    if (wasActive) onEnd(false);
  }

  return {
    get state() {
      return state;
    },
    start(newItems, newRate) {
      speechSynthesis.cancel();
      items = newItems;
      position = 0;
      rate = newRate;
      state = "speaking";
      speakCurrent();
    },
    pause() {
      speechSynthesis.pause();
      state = "paused";
    },
    resume() {
      speechSynthesis.resume();
      state = "speaking";
    },
    stop,
  };
}

// Stop talking when the visitor leaves the page
if (speechSupported) {
  window.addEventListener("pagehide", () => speechSynthesis.cancel());
}

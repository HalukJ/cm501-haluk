// The book reader: pages that turn like paper, and read-aloud.
// Without JavaScript the whole chapter is shown as normal text (#chapter-source).
import { paginate } from "./paginate.js";
import { prepareTurn, animateTurn } from "./page-turn.js";
import { createSpeaker, speechSupported } from "./speech.js";
import { loadDraft, loadProgress, saveProgress, loadSetting, saveSetting } from "./storage.js";
import { paragraphsFromText, alignIndex, pageStatus, findPageOf, wordIndexAt, percentRead } from "./reader-rules.js";

const params = new URLSearchParams(location.search);
const bookId = params.get("book") === "draft" ? "draft" : "alice";

const title = document.querySelector("#book-title");
const byline = document.querySelector("#book-byline");
const chapterHeading = document.querySelector("#chapter-title");
const source = document.querySelector("#chapter-source");
const emptyNotice = document.querySelector("#empty-book");
const controls = document.querySelector("#reader-controls");
const book = document.querySelector("#book");
const prevButton = document.querySelector("#prev-page");
const nextButton = document.querySelector("#next-page");
const status = document.querySelector("#page-status");
const sizeSelect = document.querySelector("#text-size");
const speechControls = document.querySelector("#speech-controls");
const speakButton = document.querySelector("#speak");
const stopButton = document.querySelector("#speak-stop");
const rateSelect = document.querySelector("#speak-rate");

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const SPREAD_MIN_REM = 44; // same width as the container query in styles.css

// All reader state in one place
const state = {
  paragraphs: [],
  pages: [],
  index: 0, // first visible page
  spread: false, // two pages side by side?
  turn: null, // the page that is turning right now
  forward: true,
  speakingPara: null,
};

// ---------- 1. Which book? ----------
function loadParagraphs() {
  if (bookId === "alice") {
    return [...source.querySelectorAll("p")].map((p) => p.textContent.trim().replace(/\s+/g, " "));
  }
  const draft = loadDraft();
  source.hidden = true;
  if (!draft) return [];
  document.title = `Read: ${draft.title} · PublishIt`;
  title.textContent = draft.title;
  byline.textContent = `by ${draft.author} · your book, saved in this browser`;
  chapterHeading.textContent = draft.chapterTitle || "Chapter 1";
  return paragraphsFromText(draft.text ?? "");
}

// ---------- 2. Pages on the screen ----------
function step() {
  return state.spread ? 2 : 1;
}

function canGoNext() {
  return state.index + step() < state.pages.length;
}

function canGoBack() {
  return state.index > 0;
}

function createSheet(pageIndex) {
  const sheet = document.createElement("div");
  sheet.className = "sheet";
  const text = document.createElement("div");
  text.className = "page-text chapter-text";
  const number = document.createElement("p");
  number.className = "sheet-number";
  number.setAttribute("aria-hidden", "true");

  const page = state.pages[pageIndex];
  if (page) {
    sheet.setAttribute("role", "group");
    sheet.setAttribute("aria-label", `Page ${pageIndex + 1}`);
    for (const piece of page) {
      const p = document.createElement("p");
      p.textContent = piece.text;
      p.dataset.para = piece.para;
      if (piece.para === 0 && piece.isStart) p.classList.add("drop-cap");
      if (!piece.isStart) p.classList.add("continued");
      text.append(p);
    }
    number.textContent = pageIndex + 1;
  } else {
    sheet.classList.add("is-blank");
  }
  sheet.append(text, number);
  return sheet;
}

function markSpeaking() {
  for (const p of book.querySelectorAll("[data-para]")) {
    p.classList.toggle("is-speaking", Number(p.dataset.para) === state.speakingPara);
  }
}

function render() {
  const sheets = [createSheet(state.index)];
  if (state.spread) sheets.push(createSheet(state.index + 1));
  book.replaceChildren(...sheets);
  markSpeaking();

  prevButton.disabled = !canGoBack();
  nextButton.disabled = !canGoNext();
  status.textContent = pageStatus(state.index, state.spread, state.pages.length);
  rememberPosition();
}

function rememberPosition() {
  const first = state.pages[state.index]?.[0];
  if (!first) return;
  const lastVisible = Math.min(state.index + step(), state.pages.length);
  saveProgress(bookId, {
    para: first.para,
    word: first.startWord,
    percent: percentRead(lastVisible, state.pages.length),
  });
}

// Split the text again (first load, other window size, other text size)
function layout() {
  if (state.turn) cancelTurn();
  const anchor = state.pages[state.index]?.[0] ?? loadProgress(bookId) ?? { para: 0, startWord: 0 };
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  state.spread = book.clientWidth >= SPREAD_MIN_REM * rem;
  book.classList.toggle("is-spread", state.spread);

  // a hidden page with the same size as a real one, for measuring
  const measure = createSheet(-1);
  measure.classList.add("is-measuring");
  measure.style.width = `${book.clientWidth / step()}px`;
  book.append(measure);
  state.pages = paginate(state.paragraphs, measure.querySelector(".page-text"));
  measure.remove();

  const word = anchor.startWord ?? anchor.word ?? 0;
  state.index = alignIndex(findPageOf(state.pages, anchor.para, word), state.spread);
  render();
}

// ---------- 3. Turning pages ----------
function beginTurn(forward) {
  const i = state.index;
  const blank = () => createSheet(-1);
  let config;
  if (state.spread) {
    config = forward
      ? { mode: "next-spread", under: [createSheet(i), createSheet(i + 3)], front: createSheet(i + 1), back: createSheet(i + 2) }
      : { mode: "prev-spread", under: [createSheet(i - 2), createSheet(i + 1)], front: createSheet(i), back: createSheet(i - 1) };
  } else {
    config = forward
      ? { mode: "next-single", under: [createSheet(i + 1)], front: createSheet(i), back: blank() }
      : { mode: "prev-single", under: [createSheet(i)], front: createSheet(i - 1), back: blank() };
  }
  state.forward = forward;
  state.turn = prepareTurn(book, config);
  markSpeaking();
}

function finishTurn(target, velocity) {
  animateTurn(state.turn, target, velocity, (turned) => {
    if (turned) state.index += (state.forward ? 1 : -1) * step();
    state.turn = null;
    render();
  });
}

function cancelTurn() {
  state.turn.cancel();
  state.turn = null;
  render();
}

// Buttons, arrow keys and a tap on a page
function turnPage(forward) {
  if (state.turn) return;
  if (forward ? !canGoNext() : !canGoBack()) return;
  if (reduceMotion.matches) {
    state.index += (forward ? 1 : -1) * step();
    render();
    return;
  }
  beginTurn(forward);
  finishTurn(1, 1.5);
}

prevButton.addEventListener("click", () => turnPage(false));
nextButton.addEventListener("click", () => turnPage(true));

document.addEventListener("keydown", (event) => {
  if (event.target.closest("input, select, textarea")) return; // arrow keys belong to the field there
  if (event.key === "ArrowRight" || event.key === "PageDown") turnPage(true);
  if (event.key === "ArrowLeft" || event.key === "PageUp") turnPage(false);
});

// ---------- 4. Dragging a page (mouse, pen or finger) ----------
let drag = null;

book.addEventListener("pointerdown", (event) => {
  if (state.turn || event.button !== 0) return;
  const box = book.getBoundingClientRect();
  const forward = event.clientX > box.left + box.width / 2;
  if (forward ? !canGoNext() : !canGoBack()) return;
  drag = {
    forward,
    startX: event.clientX,
    lastX: event.clientX,
    lastTime: event.timeStamp,
    width: box.width * 0.9,
    velocity: 0,
    moving: false,
  };
  book.setPointerCapture(event.pointerId);
});

book.addEventListener("pointermove", (event) => {
  if (!drag) return;
  if (!drag.moving) {
    if (Math.abs(event.clientX - drag.startX) < 8) return; // still a tap
    drag.moving = true;
    book.classList.add("is-dragging");
    beginTurn(drag.forward);
  }
  const direction = drag.forward ? -1 : 1;
  const distance = (event.clientX - drag.startX) * direction;
  const seconds = (event.timeStamp - drag.lastTime) / 1000;
  if (seconds > 0) drag.velocity = ((event.clientX - drag.lastX) * direction) / drag.width / seconds;
  drag.lastX = event.clientX;
  drag.lastTime = event.timeStamp;
  state.turn.set(Math.min(1, Math.max(0, distance / drag.width)));
});

function endDrag(cancelled) {
  if (!drag) return;
  const { moving, forward, velocity } = drag;
  drag = null;
  book.classList.remove("is-dragging");
  if (!moving) {
    if (!cancelled) turnPage(forward); // a tap turns the page
    return;
  }
  // a quick flick decides; otherwise: more than 40 % turned → finish the turn
  let target = state.turn.progress > 0.4 ? 1 : 0;
  if (velocity > 1) target = 1;
  if (velocity < -1) target = 0;
  if (cancelled) target = 0;
  finishTurn(target, velocity);
}

book.addEventListener("pointerup", () => endDrag(false));
book.addEventListener("pointercancel", () => endDrag(true));

// ---------- 5. Text size ----------
function applyTextSize(value) {
  book.style.setProperty("--reader-scale", value);
}

sizeSelect.addEventListener("change", () => {
  applyTextSize(sizeSelect.value);
  saveSetting("text-size", sizeSelect.value);
  layout();
});

// ---------- 6. Read aloud ----------
const speaker = speechSupported
  ? createSpeaker({
      onParagraph(item) {
        state.speakingPara = item.id;
        markSpeaking();
        showWord(item.id, item.startWord);
      },
      onWord(item, charIndex) {
        showWord(item.id, item.startWord + wordIndexAt(item.text, charIndex));
      },
      onEnd() {
        state.speakingPara = null;
        markSpeaking();
        updateSpeechButtons();
      },
    })
  : null;

// Turn the page by itself when the voice reaches text on the next page
function showWord(para, word) {
  const page = findPageOf(state.pages, para, word);
  const lastVisible = state.index + step() - 1;
  if (page > lastVisible && !state.turn && !drag) turnPage(true);
}

function startReading() {
  const first = state.pages[state.index]?.[0];
  if (!first) return;
  const items = [];
  for (let para = first.para; para < state.paragraphs.length; para += 1) {
    const words = state.paragraphs[para].split(" ");
    const startWord = para === first.para ? first.startWord : 0;
    items.push({ id: para, startWord, text: words.slice(startWord).join(" ") });
  }
  speaker.start(items, Number(rateSelect.value));
}

function updateSpeechButtons() {
  const labels = { idle: "Read aloud", speaking: "Pause", paused: "Continue" };
  speakButton.textContent = labels[speaker.state];
  stopButton.disabled = speaker.state === "idle";
}

if (speaker) {
  speechControls.hidden = false;
  speakButton.addEventListener("click", () => {
    if (speaker.state === "idle") startReading();
    else if (speaker.state === "speaking") speaker.pause();
    else speaker.resume();
    updateSpeechButtons();
  });
  stopButton.addEventListener("click", () => {
    speaker.stop();
    updateSpeechButtons();
  });
}

// ---------- 7. Start ----------
state.paragraphs = loadParagraphs();

if (state.paragraphs.length === 0) {
  emptyNotice.hidden = false;
} else {
  source.hidden = true;
  controls.hidden = false;
  book.hidden = false;
  sizeSelect.value = loadSetting("text-size", "1");
  applyTextSize(sizeSelect.value);
  layout();

  // new layout when the space for the book changes (rotate phone, resize window)
  let lastWidth = book.clientWidth;
  let timer = 0;
  new ResizeObserver(() => {
    if (book.clientWidth === lastWidth) return;
    lastWidth = book.clientWidth;
    clearTimeout(timer);
    timer = setTimeout(layout, 150);
  }).observe(book);
}

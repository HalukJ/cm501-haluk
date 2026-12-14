// Chapter editor on the Write page: saves while you type, counts words,
// and reads your own text aloud. Shown only when a book exists.
import { loadDraft, saveDraft, deleteDraft } from "./storage.js";
import { createSpeaker, speechSupported } from "./speech.js";
import { paragraphsFromText, countWords, readingMinutes, GENRE_LABELS } from "./reader-rules.js";

const detailsSection = document.querySelector("#details-section");
const detailsForm = document.querySelector("#book-form");
const editorSection = document.querySelector("#editor-section");
const editorTitle = document.querySelector("#editor-title");
const bookLine = document.querySelector("#editor-book");
const chapterName = document.querySelector("#chapter-name");
const chapterText = document.querySelector("#chapter-text");
const stats = document.querySelector("#chapter-stats");
const saveStatus = document.querySelector("#save-status");
const speakButton = document.querySelector("#speak-draft");
const stopButton = document.querySelector("#stop-draft");
const newBookButton = document.querySelector("#new-book");
const confirmDialog = document.querySelector("#confirm-new");

let draft = loadDraft();
let saveTimer = 0;

function showStats() {
  const words = countWords(chapterText.value);
  const minutes = readingMinutes(words);
  stats.textContent = words === 0 ? "0 words" : `${words} words · about ${minutes} min to read`;
}

function timeNow() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function save() {
  draft = { ...draft, chapterTitle: chapterName.value.trim(), text: chapterText.value };
  const ok = saveDraft(draft);
  saveStatus.textContent = ok ? `Saved at ${timeNow()}` : "Could not save: this browser does not allow storage.";
}

// Save 1 second after the last key press (not on every key)
function saveSoon() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(save, 1000);
}

function showEditor() {
  detailsSection.hidden = true;
  editorSection.hidden = false;
  editorTitle.textContent = draft.title;
  bookLine.textContent = `by ${draft.author} · ${GENRE_LABELS[draft.genre] ?? draft.genre}`;
  chapterName.value = draft.chapterTitle ?? "Chapter 1";
  chapterText.value = draft.text ?? "";
  showStats();
}

// Called by write-form.js when "Create book" was valid
export function startBook(details) {
  draft = { ...details, chapterTitle: "Chapter 1", text: "" };
  const ok = saveDraft(draft);
  showEditor();
  saveStatus.textContent = ok
    ? `“${draft.title}” is created. Write your first chapter below.`
    : "Your book could not be saved: this browser does not allow storage.";
  editorTitle.focus();
}

chapterName.addEventListener("input", saveSoon);
chapterText.addEventListener("input", () => {
  showStats();
  saveSoon();
});

// ---------- Start a different book (with a confirm dialog) ----------
newBookButton.addEventListener("click", () => confirmDialog.showModal());

confirmDialog.addEventListener("close", () => {
  if (confirmDialog.returnValue !== "delete") return;
  speaker?.stop();
  clearTimeout(saveTimer);
  deleteDraft();
  draft = null;
  detailsForm.reset();
  editorSection.hidden = true;
  detailsSection.hidden = false;
  document.querySelector("#details-title").setAttribute("tabindex", "-1");
  document.querySelector("#details-title").focus();
});

// ---------- Read my text aloud ----------
const speaker = speechSupported
  ? createSpeaker({
      onParagraph(item) {
        saveStatus.textContent = `Reading paragraph ${item.id + 1} of ${item.total}`;
      },
      onWord() {},
      onEnd(finished) {
        saveStatus.textContent = finished ? "Finished reading." : "Stopped reading.";
        updateSpeechButtons();
      },
    })
  : null;

function updateSpeechButtons() {
  const labels = { idle: "Read my text aloud", speaking: "Pause", paused: "Continue" };
  speakButton.textContent = labels[speaker.state];
  stopButton.disabled = speaker.state === "idle";
}

if (speaker) {
  speakButton.hidden = false;
  stopButton.hidden = false;

  speakButton.addEventListener("click", () => {
    if (speaker.state === "idle") {
      const paragraphs = paragraphsFromText(chapterText.value);
      if (paragraphs.length === 0) {
        saveStatus.textContent = "There is no text to read yet.";
        chapterText.focus();
        return;
      }
      const items = paragraphs.map((text, id) => ({ id, text, startWord: 0, total: paragraphs.length }));
      speaker.start(items, 1);
    } else if (speaker.state === "speaking") {
      speaker.pause();
    } else {
      speaker.resume();
    }
    updateSpeechButtons();
  });

  stopButton.addEventListener("click", () => {
    speaker.stop();
    updateSpeechButtons();
  });
}

// A book from an earlier visit? Then go straight to writing.
if (draft) showEditor();

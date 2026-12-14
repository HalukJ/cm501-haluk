// Everything PublishIt keeps in this browser (localStorage). No server.
// If storage is blocked or full, the functions fail quietly and return null / false.

const DRAFT_KEY = "publishit-draft";
const PROGRESS_PREFIX = "publishit-progress-";
const SETTING_PREFIX = "publishit-setting-";

function readJSON(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

// The book the user is writing: { title, author, genre, audience, description, chapterTitle, text, updated }
export function loadDraft() {
  return readJSON(DRAFT_KEY);
}

export function saveDraft(draft) {
  return writeJSON(DRAFT_KEY, { ...draft, updated: new Date().toISOString() });
}

export function deleteDraft() {
  try {
    localStorage.removeItem(DRAFT_KEY);
    localStorage.removeItem(`${PROGRESS_PREFIX}draft`);
  } catch {
    // nothing to do: storage is not available
  }
}

// Reading position of one book: { para, word, percent }
export function loadProgress(bookId) {
  return readJSON(`${PROGRESS_PREFIX}${bookId}`);
}

export function saveProgress(bookId, progress) {
  return writeJSON(`${PROGRESS_PREFIX}${bookId}`, progress);
}

// Small settings, for example the text size in the reader
export function loadSetting(name, fallback) {
  return readJSON(`${SETTING_PREFIX}${name}`) ?? fallback;
}

export function saveSetting(name, value) {
  return writeJSON(`${SETTING_PREFIX}${name}`, value);
}

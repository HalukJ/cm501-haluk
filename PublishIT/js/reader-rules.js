// Rules for the reader and the editor. Pure functions: no DOM, easy to test.

// Text from the editor → paragraphs (every new line starts a new paragraph)
export function paragraphsFromText(text) {
  return text
    .split(/\n+/)
    .map((line) => line.trim().replace(/\s+/g, " "))
    .filter(Boolean);
}

export function countWords(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

// About 200 words per minute when reading silently
export function readingMinutes(words) {
  return words === 0 ? 0 : Math.max(1, Math.round(words / 200));
}

// In a two-page spread the left page always has an even index (0, 2, 4 …)
export function alignIndex(index, spread) {
  const safe = Math.max(0, index);
  return spread ? safe - (safe % 2) : safe;
}

// "Pages 3–4 of 9" or "Page 3 of 9"
export function pageStatus(index, spread, total) {
  const first = index + 1;
  const last = Math.min(index + (spread ? 2 : 1), total);
  return first === last ? `Page ${first} of ${total}` : `Pages ${first}–${last} of ${total}`;
}

// Which page shows word number `word` of paragraph `para`?
export function findPageOf(pages, para, word) {
  const index = pages.findIndex((page) =>
    page.some((piece) => piece.para === para && word >= piece.startWord && word < piece.startWord + piece.words),
  );
  return index === -1 ? 0 : index;
}

// How many words come before character `charIndex` in `text`?
export function wordIndexAt(text, charIndex) {
  return countWords(text.slice(0, charIndex));
}

export function percentRead(lastVisiblePage, total) {
  return total === 0 ? 0 : Math.round((lastVisiblePage / total) * 100);
}

export const GENRE_LABELS = {
  fantasy: "Fantasy",
  drama: "Drama",
  scifi: "Action & Sci-Fi",
};

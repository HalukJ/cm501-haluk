// Rules for the library filter. Pure functions: no DOM, same input → same output.

export const GENRES = ["all", "fantasy", "drama", "scifi"];

// Trimmed, lower-case search text, so "  Alice " finds "alice".
export function normaliseQuery(text) {
  return text.trim().toLowerCase();
}

// Only known genres are allowed (for example from the address bar).
export function safeGenre(genre) {
  return GENRES.includes(genre) ? genre : "all";
}

// Does one book match the chosen genre and the search text?
export function matchesBook(state, bookGenre, bookText) {
  const genreOk = state.genre === "all" || state.genre === bookGenre;
  const textOk = bookText.toLowerCase().includes(state.query);
  return genreOk && textOk;
}

// Text for the live region, for example "3 of 8 books shown"
export function countLabel(visible, total) {
  return `${visible} of ${total} books shown`;
}

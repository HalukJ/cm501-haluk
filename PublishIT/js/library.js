// Library filter (Lab N pattern): genre buttons + search field.
// Without JavaScript the filter box stays hidden and all books are visible.
import { matchesBook, normaliseQuery, safeGenre, countLabel } from "./filter-rules.js";
import { loadDraft } from "./storage.js";
import { GENRE_LABELS } from "./reader-rules.js";

// 1. Select the elements
const filters = document.querySelector("#filters");
const search = document.querySelector("#search");
const chips = document.querySelector(".chips");
const count = document.querySelector("#count");
const empty = document.querySelector("#empty");
const reset = document.querySelector("#reset");
const list = document.querySelector("#books");

// The book you are writing (saved in this browser) comes first in the list
function addMyBook() {
  const draft = loadDraft();
  if (!draft) return;
  const genre = safeGenre(draft.genre) === "all" ? "fantasy" : draft.genre;

  const item = document.createElement("li");
  item.dataset.genre = genre;
  const card = document.createElement("article");
  card.className = `card cover-${genre}`;

  const tags = document.createElement("p");
  tags.className = "card-tags";
  for (const text of [GENRE_LABELS[genre], "Your book"]) {
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = text;
    tags.append(tag);
  }

  const heading = document.createElement("h3");
  const link = document.createElement("a");
  link.href = "read.html?book=draft";
  link.textContent = draft.title;
  heading.append(link);

  const author = document.createElement("p");
  author.className = "author";
  author.textContent = `by ${draft.author}`;

  card.append(tags, heading, author);
  item.append(card);
  list.prepend(item);
}

addMyBook();
const items = list.querySelectorAll(":scope > li");

// The state lives in one place. The view is always derived from it.
const state = { genre: "all", query: "" };

// Search only title and author, not the tags ("Read now" should not match "read").
function searchableText(item) {
  const title = item.querySelector("h3").textContent;
  const author = item.querySelector(".author").textContent;
  return `${title} ${author}`;
}

function showChosenGenre() {
  for (const button of chips.querySelectorAll("button")) {
    const isChosen = button.dataset.genre === state.genre;
    button.setAttribute("aria-pressed", String(isChosen));
  }
}

// Keep the filter in the address bar, so a filtered list can be shared.
function writeStateToUrl() {
  const params = new URLSearchParams();
  if (state.genre !== "all") params.set("genre", state.genre);
  if (state.query) params.set("q", state.query);
  const query = params.toString();
  history.replaceState(null, "", query ? `?${query}` : location.pathname);
}

function readStateFromUrl() {
  const params = new URLSearchParams(location.search);
  state.genre = safeGenre(params.get("genre") ?? "all");
  state.query = normaliseQuery(params.get("q") ?? "");
  search.value = state.query;
}

function applyFilters() {
  let visible = 0;
  for (const item of items) {
    const show = matchesBook(state, item.dataset.genre, searchableText(item));
    item.hidden = !show;
    if (show) visible += 1;
  }
  count.textContent = countLabel(visible, items.length);
  empty.hidden = visible > 0;
  showChosenGenre();
  writeStateToUrl();
}

function resetFilters() {
  state.genre = "all";
  state.query = "";
  search.value = "";
  applyFilters();
  search.focus();
}

// 2. Show the filter box (it is hidden in the HTML)
filters.hidden = false;

// 3. One listener for all genre buttons (event delegation)
chips.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return; // the click was between the buttons
  state.genre = safeGenre(button.dataset.genre);
  applyFilters();
});

// 4. Search while typing
search.addEventListener("input", () => {
  state.query = normaliseQuery(search.value);
  applyFilters();
});

// The search field sits in <search>, not a <form>: Enter does nothing extra.
reset.addEventListener("click", resetFilters);

readStateFromUrl();
applyFilters();

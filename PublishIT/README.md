# PublishIt – CM501 final project

**Topic:** PublishIt, an e-book app for readers and writers. Readers open books on pages like a printed novel; writers start and share their own books.
**Audience:** readers (mostly on phones) and writers (also on laptops), including people who use a keyboard, a screen reader or zoom.
**Technology:** HTML, plain CSS with design tokens, and JavaScript modules. No server: this is a front-end only.
**Status:** final project, built on my assignments `../EPA3/` (HTML + CSS) and `../EPA4/` (Session 8 JavaScript). This folder adds the real reading and writing features: pages that turn like paper, read-aloud, and a chapter editor that saves in the browser.

| Page | Purpose |
|---|---|
| index.html | Home: intro, continue reading (with your real progress), features, FAQ |
| library.html | All books, with a genre and search filter; your own book appears first |
| read.html | The reader: Chapter I of *Alice's Adventures in Wonderland* (public domain), or your own book (`read.html?book=draft`), on pages that turn like paper, with read-aloud |
| write.html | “Start a new book” form with accessible validation, then a chapter editor with autosave and read-aloud |
| about.html | What PublishIt is, who it is for, what it can do, the developer |
| styleguide.html | Colour tokens with contrast, type scale, spacing, components with states, breakpoints |

The pages use ES modules (`<script type="module">`), so open them through a local server (VS Code Live Server, or `npx serve .` in this folder), not by double-clicking.

## Final project: reader, read-aloud and editor

All of this is plain JavaScript modules in `js/`, with no library, no server and no build step.

| File | What it does |
|---|---|
| `js/storage.js` | Saves your book, your reading place and the text size in `localStorage` (try/catch: if storage is blocked, the page still works). |
| `js/reader-rules.js` | Pure functions without the DOM: paragraphs from text, word count, reading time, “Pages 3–4 of 9”, which page a word is on. |
| `js/paginate.js` | Splits the text into pages that fit **this** screen: it fills a hidden page and lets the browser measure when the text no longer fits. A long paragraph continues on the next page. |
| `js/page-turn.js` | The turning page: a 3D card (`rotateY`, `backface-visibility`) with the page on the front and the next page on the back, moved by a small spring simulation (stiffness + damping) in `requestAnimationFrame`, with a shadow that is strongest when the page stands up. |
| `js/reader.js` | The reader: two pages side by side when the book is at least 44rem wide, one page on a phone. Turn with the buttons, the arrow keys / PageUp / PageDown, a tap on the page, or drag the page (pointer events: mouse, pen and finger); a quick flick or more than 40 % turned finishes the turn, otherwise the page falls back. Repaginates on resize and text size change and keeps your place. |
| `js/speech.js` | Read-aloud with the browser's own voice (Web Speech API `speechSynthesis`), one paragraph at a time. |
| `js/editor.js` | Chapter editor on the Write page: saves 1 second after you stop typing, word count and reading time, read your own text aloud, open it as a book, and “Start a different book” with a `<dialog>` to confirm. |
| `js/home.js` | Shows on Home how far you really read. |

**Accessibility choices**
- Without JavaScript the whole chapter is normal text on the Read page, and the reader controls stay hidden (no dead buttons).
- Every page turn is also a button and a key; the page status (“Pages 3–4 of 5”) is a live region. The turning card is `aria-hidden`, so a screen reader only meets the real pages (`role="group"`, “Page 3”).
- With “reduce motion” switched on in the system, pages change without animation.
- Read-aloud marks the paragraph that is read and turns the page by itself; you can pause, continue, stop and choose the speed. If the browser has no voices, the buttons are not shown.
- Larger text (Normal / Large / Extra large) splits the pages again, so text is never cut off.

**Still planned:** opening your own PDF books in the reader; saving books on a server (needs a back-end, which is outside this course).

## Design

PublishIt is for readers and writers who want a calm place to read and write, mostly on a phone. It should feel like a printed novel: cream paper, dark brown ink and Georgia for reading text, with the system font for buttons, forms and navigation; in dark mode it feels like reading by lamplight. All colours, sizes and spacings are tokens in `:root` at the top of `styles.css`, dark mode only changes the token values, and every text colour has at least 4.5 : 1 in both modes (the ratios are in the style guide). The page layout uses Grid (cards, intro, open book) and Flexbox inside components (header, navigation, chips, buttons). The layout changes at 40rem (two book covers fit) and 64rem (three covers fit, the intro gets a shelf of covers), and the open book uses a container query: it shows two pages when its own box is at least 44rem wide. Headings are fluid with `clamp()` and paragraphs are at most 65ch wide. I tested all six pages at 320, 375, 768, 1024, 1280 and 1920 px (no horizontal scrolling), with the keyboard and in light and dark mode. AI (Claude) helped me with the spec in Session 7, built the pages from my PublishIt spec and tokens, and ran the checks; I reviewed the result and must be able to explain every line.

## Behaviour (plan) – from EPA 4

1. **The feature in one sentence:** Visitors can filter the library by genre and search by title or author, so that they find a book to read quickly.
2. **The data:** `data/books.json` in this repository (8 books). Two example objects:
   ```json
   { "id": "alice", "title": "Alice's Adventures in Wonderland", "author": "Lewis Carroll", "genre": "fantasy", "year": 1865, "pages": 98, "readable": true }
   { "id": "mother-earth", "title": "Mother Earth", "author": "Haluk Şenocak", "genre": "drama", "year": 2026, "pages": 184, "readable": false }
   ```
   (The page counts are example values for the demo.)
3. **The states:** loading: “Loading books …” in the live region · error: “The books could not be loaded.” with a “Try again” button · empty: “No books found.” with “Show all books” · success: the covers and “3 of 8 books shown”.
4. **Without JavaScript:** all 8 books are in the HTML and stay visible; the filter box stays hidden, so there are no dead buttons. The Write form is still checked by the browser (`required`, `minlength`).

**Done in Session 8:**
- `js/library.js` + `js/filter-rules.js` (Lab N): the filter box is hidden in the HTML and shown by the script; genre buttons with one click listener (event delegation) and `aria-pressed`; search on the `input` event; state in one object, the view derived from it; live region “x of 8 books shown”; empty message with a reset button that moves focus back to the search field; the filter is kept in the address bar (`?genre=drama&q=king`) with `URLSearchParams` and `history.replaceState`. The rules (pure functions) are separate from the DOM code.
- `js/write-form.js` + `js/form-messages.js` (Lab O): `form.noValidate = true`; messages from `field.validity`; error text with ⚠ above each field (after the legend for the radio group), `aria-invalid` and `aria-describedby` (the hint id stays); on submit an error summary with one link per problem gets the focus; errors disappear as soon as a field is valid; all valid → the book is created and the chapter editor opens (final project).
- All data on the page is written with `textContent`, never `innerHTML`.

**Later (Session 9):** load the books with `fetch` from `data/books.json` (async/await, `response.ok`, try/catch, loading and error states), rewrite the modules in TypeScript and commit the compiled JavaScript, then the full “Behaviour” section.

## Tests

Done on 14 December 2026 in the Claude Code browser pane (Chromium), through a local server:

| What I tried | What happened |
|---|---|
| All 6 pages at 320, 375, 768, 1024, 1280, 1920 px | No horizontal scrolling. (At first the tables made the home page and style guide too wide at 320 px; fixed with `min-width: 0` on the grid children of `main`.) |
| Library: Drama | “2 of 8 books shown”, Drama has `aria-pressed="true"`, address bar `?genre=drama` |
| Library: Drama + search “martin” | “0 of 8 books shown” and the “No books found” message |
| Library: search “xyz”, then “Show all books” | message appears; reset shows 8 of 8 and focus returns to the search field |
| Library: open `library.html?genre=fantasy&q=george` | Fantasy chosen, “george” in the field, 2 of 8 shown |
| Library: keyboard only (Tab to “Drama”, Space) | filter works, focus ring visible |
| Write: submit the empty form | summary “There are 5 problems …” gets the focus, 5 links, ⚠ message above each field, `aria-invalid` set |
| Write: type “B” as title, submit | “Enter a title with at least 2 characters.” |
| Write: fix a field | its error disappears while typing; the hint stays in `aria-describedby` |
| Write: all fields valid | book created, the editor opens with focus on the book title (final project) |
| Reader: Next / Previous buttons, arrow keys | turns 1–2 → 3–4 → 5; Next is disabled on the last page; status updates |
| Reader: drag the right page to the left with the mouse | the page follows the mouse and turns (3–4 → 5) |
| Reader: short slow drag, then let go | the page springs back, nothing changes |
| Reader: tap on the right / left page | next / previous page |
| Reader: 375 px (phone) | one page at a time, no horizontal scrolling |
| Reader: text size Extra large, then Normal | 7 → 13 pages, all text fits; back to 7 pages at the same place |
| Reader: Read aloud, Pause, Stop | paragraph highlighted, button shows Pause / Continue / Read aloud, Stop is disabled when idle |
| Reader: reload | opens at the page where I stopped; Home shows “40 % read” |
| Editor: type 3 lines | “29 words · about 1 min to read”, “Saved at 18:49”; still there after reload |
| Editor: Library and “Open as a book” | my book first in the Library (9 of 9), opens in the reader with a drop cap |
| Editor: “Start a different book” → Keep / Delete | Keep: nothing changes; Delete: book removed, form shown, focus on its heading |
| All pages: one h1, no skipped heading levels, every field labelled, no duplicate ids, all `aria-describedby` targets exist, all internal links load | OK |
| Console | no errors |
| Dark mode (emulated) | Read page, style guide and Write form checked by eye |
| CSS: search for `#` and `px` | hex colours only in the two token blocks; px only for 1–4px borders, outlines and shadows |

Not done yet: testing read-aloud with a real screen reader running at the same time, a long book (more than one chapter), W3C validator, axe/WAVE, a real screen reader (NVDA), real phones, JavaScript disabled in DevTools, 400 % zoom in a real browser window (only the 320 px width was tested), classmate peer review.

## HTML baseline (Session 4, M1–M10)

| Item | Result |
|---|---|
| M1 | Every page has `lang`, UTF-8, viewport, a unique title and description, and a favicon. |
| M2 | header, nav, main and footer on every page; the skip link comes first. |
| M3 | The same main navigation on every page, with `aria-current="page"` on the current page. |
| M4 | One h1 per page and no skipped heading levels (checked by script). |
| M5 | No content images; decorative icons are `aria-hidden`. |
| M6 | Navigation, cards and plans use lists and a table with caption and header cells. |
| M7 | Links say where they go. The About page links to the GitHub repository. A public e-mail address is still missing. |
| M8 | About has a `<time datetime>`. |
| M9 | The Write form has visible labels, hints, required fields, a fieldset with legend for the radio group and a real submit button. |
| M10 | See Tests. |

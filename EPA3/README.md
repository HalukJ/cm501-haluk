# PublishIt – EPA 3: Style guide + responsive home page

**Topic:** PublishIt, an e-book app for readers and writers. Readers open books on pages like a printed novel; writers start and share their own books.
**Audience:** readers (mostly on phones) and writers (also on laptops), including people who use a keyboard, a screen reader or zoom.
**Technology:** HTML and plain CSS with design tokens (no JavaScript in EPA 3). The interactive version with JavaScript is in [`../EPA4/`](../EPA4/).

| Page | Purpose |
|---|---|
| index.html | **Part B** – home: intro, continue reading (open book), library preview, plans, FAQ |
| styleguide.html | **Part A** – colour tokens with contrast, type scale, spacing, components with states, breakpoints |
| library.html | All 8 books as book covers |
| read.html | Chapter I of *Alice's Adventures in Wonderland* (public domain) as an open book |
| write.html | “Start a new book” form (the browser checks the required fields) |
| about.html | What PublishIt is, who it is for, what is planned, the developer |

## Design

PublishIt is for readers and writers who want a calm place to read and write, mostly on a phone. It should feel like a printed novel: cream paper, dark brown ink and Georgia for reading text, with the system font for buttons, forms and navigation; in dark mode it feels like reading by lamplight. All colours, sizes and spacings are tokens in `:root` at the top of `styles.css`, dark mode only changes the token values, and every text colour has at least 4.5 : 1 in both modes (the ratios are in the style guide). The page layout uses Grid (cards, intro, open book) and Flexbox inside components (header, navigation, buttons). The layout changes at 40rem (two book covers fit) and 64rem (three covers fit, the intro gets a shelf of covers), and the open book uses a container query: it shows two pages when its own box is at least 44rem wide. Headings are fluid with `clamp()` and paragraphs are at most 65ch wide. I tested all six pages at 320, 375, 768, 1024, 1280 and 1920 px (no horizontal scrolling), with the keyboard and in light and dark mode. AI (Claude) helped me with the spec in Session 7, built the pages from my PublishIt spec and tokens, and ran the checks; I reviewed the result and must be able to explain every line.

## Tests

Done on 14 December 2026 in the Claude Code browser pane (Chromium), through a local server:

| What I tried | What happened |
|---|---|
| All 6 pages at 320, 375, 768, 1024, 1280, 1920 px | No horizontal scrolling. (At first the tables made the home page and style guide too wide at 320 px; fixed with `min-width: 0` on the grid children of `main`.) |
| Keyboard (Tab) on Library and Write | the focus ring (3px) was visible on links, buttons and fields |
| All pages: one h1, no skipped heading levels, every field labelled, no duplicate ids, all `aria-describedby` targets exist, all internal links load | OK |
| Dark mode (emulated) | Read page and style guide checked by eye |
| CSS: search for `#` and `px` | hex colours only in the two token blocks; px only for 1–4px borders, outlines and shadows |

Not done yet: W3C validator, axe/WAVE, a real screen reader (NVDA), real phones, 400 % zoom in a real browser window (only the 320 px width was tested), classmate peer review.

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

# Spec · Component page (v3)

**Pair:** Haluk / Endrit **Topic:** own project: **PublishIT**, an e-book app. People can read books in a real book format. Writers can write their ideas as books and share them.

> Write it so that someone who has never seen your project could build exactly this page.
> Every requirement must be **checkable**: "accessible" is not checkable, "every control can be reached with Tab and shows a 3 px focus ring with ≥ 3 : 1 contrast in both modes" is.

## 1 · Purpose and audience (2–3 sentences)

This is the home page of PublishIT for a user who is logged in. Readers use it to read books, writers use it to write and share books. Most people use a phone, writers also use a laptop, so we build mobile first. It should feel like a printed novel: cream paper, dark brown text, a serif font, calm. In dark mode it feels like reading by lamplight: dark brown background, cream text.

## 2 · Structure (Sessions 3–4)

- Landmarks in this order: `<header>` (with `<nav aria-label="Main">`) → `<main id="main">` → `<footer>` (with `<nav aria-label="Footer">`). Only the skip link is outside them.
- Headings (one h1, no skipped levels):
  - h1: "Continue reading"
    - h2: "Your library"
      - h3: one per book (the book title)
    - h2: "Plans"
    - h2: "Start a new book"
    - h2: "Frequently asked questions"
- HTML elements:
  - Header: logo "PublishIT" is a link. Nav is a `<ul>` of links: Home, Library, Write. Home has `aria-current="page"`. The account name "Haluk" is a link.
  - Hero: `<section>` labelled by the h1. Book title in `<cite>`.
  - Cards: `<ul>`, each `<li>` has one `<article>`.
  - Price table: `<table>` with `<caption>`. Plan names: `<th scope="col">`. Feature names: `<th scope="row">`.
  - Form: `<form>`. Every field has a visible `<label for>`. Title: `<input type="text" required>`. Genre: `<select>`. Description: `<textarea>`. Submit: `<button type="submit">`.
  - Notice boxes: `<aside role="note">` (the role keeps axe from flagging an aside inside `<main>`), starting with the word "Info:" or "Warning:".
  - Accordion: one `<details>` + `<summary>` per question.
  - Footer: `<p>` with copyright, and a `<ul>` of links.
- `<html lang="en">`, `<title>Home · PublishIT</title>`. First focusable element: skip link "Skip to main content" → `#main`. Hidden until it gets focus, then visible top left.

## 3 · Design tokens (Session 6)

| Token (by role) | Light | Dark | Contrast against (and ratio) |
|-----------------|-------|------|------------------------------|
| `--color-text` | `#2b211b` | `#f1e7dc` | bg: 14.7 / 14.0 · surface: 15.7 / 11.2 |
| `--color-bg` | `#fbf7f2` | `#241a14` | page background |
| `--color-surface` | `#ffffff` | `#3b2a20` | cards, table, form, notices |
| `--color-brand` | `#6b2e1f` | `#e8b9a6` | bg: 9.7 / 9.7 · surface: 10.3 / 7.8 |
| `--color-accent` | `#9c4520` | `#f0a77e` | bg: 6.0 / 8.5 · surface: 6.4 / 6.8 · button text on it (`#ffffff` / `#241a14`): 6.4 / 8.5 |
| `--color-focus` | `#1d4ed8` | `#9cc3ff` | bg: 6.3 / 9.5 · surface: 6.7 / 7.6 |
| `--color-error` | `#b42318` | `#ff9b8f` | bg: 6.2 / 8.4 · surface: 6.6 / 6.7 |
| `--color-header-bg` | `#6b2e1f` | `#1a120d` | header and footer background (like a leather book cover) |
| `--color-header-text` | `#fbf7f2` | `#f1e7dc` | header-bg: 9.7 / 15.1 |
| `--color-on-accent` | `#ffffff` | `#241a14` | text on accent buttons: 6.4 / 8.5 |
| `--color-border-subtle` | `#2b211b` at 20 % | `#f1e7dc` at 20 % | table borders, dark-mode card border (decoration only) |
| `--color-cover-fantasy` | `#2f4a3a` | same | cover text `#fbf7f2`: 9.1 |
| `--color-cover-drama` | `#5a2a3a` | same | cover text `#fbf7f2`: 10.8 |
| `--color-cover-scifi` | `#1f3550` | same | cover text `#fbf7f2`: 11.7 (covers are "printed", so they do not change in dark mode) |
| `--color-cover-border` | `transparent` | `rgb(241 231 220 / 0.2)` | 1px border around covers, visible only in dark mode (decoration) |
| `--color-highlight` | `#f6e9dc` | `#4a3527` | "your plan" column. text: 13.2 / 9.4 · accent: 5.4 / 5.8 |
| `--color-header-focus` | `#fbf7f2` | `#9cc3ff` | header-bg: 9.7 / 10.3 (blue focus on the light header is only 1.5, so the header gets its own focus colour) |

Ratios are written as light / dark, all as "x : 1".
What each colour is for: brand = logo and headings · accent = links and buttons · focus = keyboard focus ring only · error = form errors.
Dark mode uses `prefers-color-scheme: dark`. Only the token values change.

- Fonts (max. 2, no web fonts): reading font `Georgia, "Times New Roman", serif` for text and headings. UI font `system-ui, sans-serif` for nav, buttons, form, table and labels. Sizes: body 1.125rem (line-height 1.6), h1 2.5rem, h2 1.75rem, h3 1.25rem (headings line-height 1.2), small 0.875rem, logo 1.5rem (`--size-logo`).
- Spacing (5 steps, all margins, paddings and gaps use these): `--space-1` 0.25rem · `--space-2` 0.5rem · `--space-3` 1rem · `--space-4` 2rem · `--space-5` 4rem.
  Where: between sections `--space-5` · between cards `--space-4` · inside cards and between label and field `--space-1`–`--space-2` · header padding `--space-3` (sideways `--space-4` from 40rem). The form has `--color-surface`, padding `--space-3`, `--radius`.
- Radius: `--radius` 0.5rem everywhere, except book covers: `--radius-book` `0.25rem 0.5rem 0.5rem 0.25rem` (spine side less round).
- Book shadow: `--shadow-book` `4px 4px 0 rgb(0 0 0 / 0.2)`; on hover `--shadow-book-hover` `6px 8px 0 rgb(0 0 0 / 0.25)`. Shadow: `--shadow` `0 1px 3px rgb(0 0 0 / 0.15)` on cards, light mode only. In dark mode cards have a 1px border in `--color-text` at 20 % opacity instead.

## 4 · Layout per breakpoint (Session 5)

| Viewport | Header | Card grid | Other components |
|----------|--------|-----------|------------------|
| 320 px | Logo, nav links, "Haluk" in this HTML order, in one flex row that wraps onto a second row if it does not fit. No CSS `order`: what you see is the Tab order. | 1 column | Everything full width, one below the other. The price table scrolls sideways inside its own box (`overflow-x: auto`, `tabindex="0"`, `role="region"`, `aria-label="Plans table"`). The page never scrolls sideways. Page padding `--space-3`. |
| ≥ 40rem (two cards of 16rem + gap fit) | All in one row. | 2 columns | Table fits without scrolling. Page padding `--space-4`. |
| ≥ 64rem (three cards of 16rem fit) | All in one row. | 3 columns | `<main>` max. 64rem wide, centered. Hero paragraphs and the whole form max. `65ch` wide. |

Grid or Flexbox: **Grid** for the cards, because they have rows and columns (2D), gap `--space-4`. **Flexbox** for the header and nav, because they are one row of items with different widths (`flex-wrap: wrap`, `justify-content: space-between`, gap `--space-3`).

## 5 · Components and their states

**Same for all components:**
- Every h2 is a "chapter heading": below it a 3rem wide, 3px line in `--color-accent` (`::after`), margin `--space-2` above the line.
- Links: `--color-accent`, underlined. Hover: underline 2px thick. Focus-visible: 3px solid outline in `--color-focus`, offset 2px (in header and footer: `--color-header-focus`).
- Buttons: background `--color-accent`, text `#ffffff` (light) / `#241a14` (dark), UI font, bold, padding `--space-2` `--space-3`, `--radius`. Hover: background `--color-brand` (10.3 / 9.7). Focus-visible: same as links.
- Disabled button: real `disabled` attribute, opacity 0.6, `cursor: not-allowed`, no hover change, Tab skips it.

1. **Header + nav:** background `--color-header-bg`, text `--color-header-text`. Logo "PublishIT" (reading font, 1.5rem, bold). Links Home, Library, Write (UI font, no underline; hover: underline). Current link Home: `aria-current="page"`, bold, 3px bottom border (not colour only). "Haluk" link on the right. All links go to `#`.
2. **Hero (an open book):** h1 "Continue reading". Book title "Harmes Hell – The Birth Of Light" (in `<cite>`, reading font, italic, 1.75rem) by Haluk Şenocak. Progress: `<label>` "Page 42 of 310" + `<progress value="42" max="310">`, full width, `accent-color: var(--color-accent)`. A link that looks like a button: "Continue reading". Background `--color-surface`, padding `--space-4`, `--radius`, `--shadow-book`.
   From 64rem: two "pages" side by side (Grid, 2 equal columns): left page = book title and author, centered; right page = h1, progress, button. Between the pages a 1px line in `--color-border-subtle` (the book's middle). Below 64rem: one page, in the order h1, title, author, progress, button.
3. **Card grid + card:** h2 "Your library". 6 cards in this order:
   - Harmes Hell – The Heir · Haluk Şenocak · Fantasy
   - Mother Earth · Haluk Şenocak · Drama
   - The Last Score · Haluk Şenocak · Action & Sci-Fi
   - The Long Walk · Stephen King · Drama
   - A Game of Thrones · George R. R. Martin · Fantasy
   - A Clash of Kings · George R. R. Martin · Fantasy

   Each card looks like a **book cover**: `aspect-ratio: 2 / 3`, background by genre (`--color-cover-fantasy`, `--color-cover-drama`, `--color-cover-scifi`), text `#fbf7f2`, `--radius-book`, `--shadow-book`. A **spine** on the left: 0.75rem wide band, `rgb(0 0 0 / 0.25)` over the cover colour. Inside (padding `--space-3`, left padding `--space-4` because of the spine): genre label at the top ("Genre: …", UI font, small, 1px border `#fbf7f2`), h3 title as a link in the middle (reading font, 1.25rem, centered, `#fbf7f2`, no underline), "by …" author at the bottom (small, centered). Covers have a 1px border in `--color-cover-border` (transparent in light, visible in dark), so dark mode only changes a token. No images.
   Hover: the card moves up 0.25rem (`transform`) and gets `--shadow-book-hover`; with `prefers-reduced-motion: reduce` there is no movement, only the shadow. Focus: the title link has no own outline; instead the **whole card** gets a 3px outline in `--color-focus`, offset 3px (`article:has(a:focus-visible)`), so the ring is on the page background (6.3 / 9.5), not on the cover (blue on a cover would be only 1.4–1.9).
4. **Price table:** h2 "Plans". Caption: "PublishIT plans, price per month".

   | | Free | Pro Reader | Pro Writer (your plan) |
   |---|---|---|---|
   | Price | 0 € | 10 € | 5 € |
   | Uploaded books | 4 | unlimited | 4 |
   | Read books shared with you | ✓ | ✓ | ✓ |
   | Write and share your own books | 1 book | — | unlimited |
   | Choose a plan | Choose Free | Choose Pro Reader | Current plan (disabled) |

   The "Pro Writer (your plan)" column has background `--color-highlight` and its column header a 4px top border in `--color-accent`.
   The top-left corner cell is an empty `<td>`. Plan buttons are `type="button"` (no action yet). ✓ and — have hidden text "yes" / "no" for screen readers. Cell padding `--space-2`, borders 1px `--color-text` at 20 % opacity.
5. **Form:** h2 "Start a new book". Fields: "Title" (required), "Genre" (Fantasy, Drama, Action & Sci-Fi), "Short description (optional)" (4 rows). Button "Create book". Fields: `--color-surface`, 1px border `--color-text`, `--radius`, padding `--space-2`, full width.
   **Error state (always shown, in the HTML):** Title has `aria-invalid="true"` and a 2px border in `--color-error`. Between label and field: "⚠ Please enter a title for your book." The ⚠ is in `<span aria-hidden="true">` so screen readers only read the text. in `--color-error`, linked with `aria-describedby`. Icon + text, not colour only.
6. **Notice boxes:** two `<aside>` after the hero.
   - "**Info:** Books shared with you appear in your library." (4px left border `--color-focus`)
   - "**Warning:** You have used 3 of 4 uploaded books." (4px left border `--color-accent`)

   Both: `--color-surface`, padding `--space-3`, `--radius`.
7. **Accordion:** h2 "Frequently asked questions". Three `<details>`, all closed:
   - Where can I share a book? → Open your book in Write and choose Share. Shared books appear in the other person's library.
   - Where can I subscribe? → In Plans on this page: choose Pro Reader or Pro Writer.
   - Can I group my books by topic? → Yes. Every book has a genre (e.g. Fantasy, Drama), and your library can be grouped by genre.

   `<summary>`: UI font, bold, padding `--space-2`, `cursor: pointer`. Hover: underline. Focus-visible: like links.
8. **Footer:** `--color-header-bg`, `--color-header-text`, padding `--space-4`. "© 2026 PublishIT". Links: About, Help, Privacy (to `#`). Focus: `--color-header-focus`.

## 6 · Constraints

- Version A: plain CSS, one file `css/style.css`, all values from the tokens
- Version B: Tailwind v4, the same tokens in `@theme`, no custom CSS except `@theme` (and why if you need more)
- No JavaScript, no external libraries or fonts, no images at all (✓ and ⚠ are text characters).
- The AI must **not**:
  - add sections, components or text that are not in this spec, or change any text
  - use colours, sizes or spacing that are not tokens (allowed: 1–4px borders and outlines, opacity, `65ch`)
  - use `!important`, `style="…"`, `<script>`, `<img>` or a hamburger menu
  - in Version B: use arbitrary values like `p-[13px]` or `bg-[#123456]`
- No animations except the card hover move. Not in this page (maybe in the final project): read-aloud for books.

## 7 · Acceptance criteria (checkable sentences)

1. W3C validator: 0 errors in both versions.
2. WAVE (or axe DevTools): 0 errors and 0 contrast errors in light and in dark mode. Alerts are checked by hand.
3. Tab order: skip link → logo → Home → Library → Write → Haluk → … → footer links, and it matches the visual order at every width. Every link, button, field, `<summary>` and the table box shows a visible 3px focus ring. Tab skips the disabled button.
4. At 320 px the page does not scroll sideways. Cards: 1 column, from 40rem 2, from 64rem 3.
5. Version A: hex colours (`#…`) appear in `style.css` only inside the two token blocks (light and dark).
6. In dark mode every colour is the Dark value from the token table, and the colour picker shows the same ratios.
7. Exactly one `<h1>`, and the headings are exactly the list in section 2.
8. The Title field has `aria-invalid="true"`, its error is linked with `aria-describedby`, and it shows ⚠ + text.
9. Cards: every card is 2 : 3 (height = 1.5 × width), has a visible spine, and its cover colour matches its genre.
10. With `prefers-reduced-motion: reduce` (DevTools → Rendering) the cards do not move on hover.
11. No `<script>`, no `<img>`, no link to another website in either version.

## Spec review by pair __________ (sentences that are not checkable or not clear)

- …

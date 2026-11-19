# Haluk's Page

A student portfolio for classmates, instructors and visitors who want to browse my software projects and see what I am learning. Open `index.html` and `styleguide.html` to review the EPA 3 work.

| Page | Purpose |
|---|---|
| `index.html` | Introduction, project highlights and website notes |
| `about.html` | Background and notes on websites I use |
| `projects.html` | Course projects and a filter by subject |
| `contact.html` | Portfolio contact information via GitHub |
| `styleguide.html` | Shared tokens, component states and breakpoints |

## HTML baseline

The existing personal homepage supplied the topic. The [course's Lab G starter](https://github.com/sr-mudt/cm501-labs/tree/main/session-04/project-starter) supplied the semantic structure and checklist. An existing MatchLab image from the workspace illustrates the algorithm project.

| Item | Location and result |
|---|---|
| M1 | All pages have their own title and description, plus UTF-8, language, viewport and favicon. |
| M2 | All pages have a skip link, header, navigation, main content and footer. |
| M3 | The same navigation list links all pages. The selected page uses `aria-current="page"`. |
| M4 | Each page has one h1 with headings in order. |
| M5 | The MatchLab figure has alt text, dimensions and a caption. Below-the-fold use on Projects has lazy loading. |
| M6 | Navigation and project cards use lists, and the card content uses articles. |
| M7 | Links describe their destinations. The Contact page has an address element with a GitHub profile link. Add a public email address or phone number supplied by Haluk to complete the contact method required by Lab G. |
| M8 | Projects uses a machine-readable date for the Campus Café repair. |
| M9 | The Projects filter uses a visible label, native required select and a submit button. Autocomplete and grouping are unnecessary for a single topic select. |
| M10 | Local Nu HTML Checker found 0 errors in all five pages. Local axe-core 4.10.3 found 0 violations for the tested WCAG rules at 320 and 1280 CSS pixels. Edge Tab/Enter checks covered navigation, skip-link activation and focus on the main content controls. |

## Design

The portfolio is for classmates, instructors and anyone who wants to see my coursework on a phone or desktop. The warm background and green headings give the page a calm feel, while Georgia headings and locally available system text separate titles from reading content. The design uses Grid for the page and card columns and Flexbox to wrap links and align the actions inside components. At 48rem the image and introduction fit side by side, and at 72rem the cards have room for three columns. I checked responsive widths, 400% browser zoom and keyboard focus in Edge, and calculated the listed contrast ratios from the CSS colours. AI helped interpret the brief, prepare the local starter and run the documented browser and accessibility checks.

## Tests and remaining work

- No horizontal scrolling at 320, 375, 767, 768, 1024, 1151, 1152, 1280 or 1920 CSS pixels. The homepage and guide were compared visually on desktop and at 320 CSS pixels.
- In Edge 157, actual 400% browser zoom reduced the 1280 CSS pixel viewport to 320 CSS pixels. The homepage and style guide each measured 320 CSS pixels wide with no horizontal scrolling.
- The project filter blocked an empty selection and returned the expected results when a topic was chosen.
- Contrast examples use the WCAG relative luminance calculation. The colour pairings and their ratios are shown in the style guide.
- Session 6 peer review and feedback: pending. Physical devices and screen reader: pending.
- GitHub Pages deployment and submission links: not yet verified. The source files are included in this repository.

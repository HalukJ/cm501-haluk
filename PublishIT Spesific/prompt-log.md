# Prompt log

Pair: Haluk / Endrit · AI tools: Claude (chat, it helped us with the spec), Claude Code (it built the page)

| # | Version | What we asked | What came back | What we changed | Cause: AI or our spec? |
|:-:|:-:|---|---|---|:-:|
| 1 | A | We pasted spec v1 and asked for Version A only. We also asked the AI to tell us which sentences it had to guess. | We got the whole page and it looked close to what we wanted. But the AI found 13 places where our spec was not clear. For example, our notice boxes broke an axe rule, the header order at 320 px was different from the Tab order, and the warning icon was read out loud. | We fixed 9 sentences in our spec and made spec v2. | Our spec |
| 2 | A | We gave it spec v2 and said: change only what is new in v2. | It made 5 small changes. The rest was already OK. It found one more unclear thing: we did not say if the hero and the notice boxes count as sections for the spacing. | We did not change anything by hand and took the AI's answer. Then we tested it ourselves: axe showed 0 issues in light mode and the header looked fine at 320 px. | Our spec |
| 3 | A | The page worked, but it looked too simple for a book app. We made spec v3 with exact design rules and asked the AI to make the page more beautiful with only these changes. | Now the cards look like book covers with a spine and a colour for each genre, the hero looks like an open book, every h2 has a small line under it, and our plan is highlighted in the table. The AI still had to guess 10 things, for example the hover speed. It also found that our spec said two different things about the card shadow. | We did not change anything by hand. We tested it: dark mode works and the covers are visible, axe showed 0 issues in light and dark mode, and the W3C validator found no errors. We saw that the covers are quite big. | Our spec |
| 4 | B | We used the same spec v3 and the same tokens and asked for Version B with Tailwind v4. We asked for a list of all CSS outside theme and all guesses. | It looks almost the same as Version A. The AI had to rename some tokens because Tailwind needs its own names, and it called the breakpoints md and lg. It made the headings bold because Tailwind removes that. For the cover border in dark mode it used a dark class and not a token. | Nothing by hand. First we tested the wrong page by mistake, it was Version A. We saw this in the address bar and tested again on the Tailwind page: dark mode works and axe showed 0 issues. | Both. The AI broke our token rule, and our spec did not say anything about Tailwind names. |
| 5 | B | We asked what it did to set up Tailwind and why it needed CSS outside theme. | Tailwind was not installed yet, so the AI installed version 4.3.5. Only two rules are outside theme. The first one holds the dark colours, because theme can only keep one value per token. The second one fixes the progress bar, because Tailwind's reset made Chrome draw it green. The spine, the line under the headings and the focus ring around the cards are done with normal Tailwind classes. | Nothing, both reasons made sense to us. | No mistake, it was only a question |
| 6 | B | We added a new token for the cover border to our spec and asked the AI to use it in Version B instead of the dark class. | It added the token in theme and in the dark block and changed the class on all 6 covers. The covers still have the 2 : 3 shape. | Nothing by hand. The page looks the same in light mode, and in dark mode the thin border around the covers is still there. No problems. | AI (it broke our token rule in row 4) |

## Spec changes

| Spec section | Before | After | Why |
|---|---|---|---|
| 2 Notice boxes | aside | aside with role note | axe does not allow an aside inside main |
| 4 Header at 320 px | Haluk in row 1, menu in row 2 | logo, menu and Haluk in the same order as in the HTML | what you saw was not the same as the Tab order |
| 5 Price table | the button row had no heading | the row is called Choose a plan, the corner cell is empty, the buttons are normal buttons | the AI had to guess |
| 5 Form error | the warning icon was read out loud | the icon is hidden from screen readers | a screen reader said warning sign before the message |
| 4 Layout | hero and form text 65ch | hero text and the whole form 65ch | it was not clear what we meant |
| 3 Fonts | no line height for headings | headings 1.2 and a token for the logo size | the big h1 looked too loose |
| 3 Spacing | only the five spacing steps | we wrote where each step is used | the AI made up the gaps |
| 3 Tokens | button text colour and table border were not tokens | two new tokens | some values were not in our token table |
| 7 Criterion 2 | axe 0 violations | WAVE or axe, 0 errors and 0 contrast errors | we wanted to be able to use both tools |
| 7 Criterion 3 | only the Tab order | the Tab order is the same as what you see at every width | so that the header problem can be checked |
| 5 Cards, hero, headings, table | plain white cards and a plain hero | book covers, an open book hero, a line under each h2, our plan highlighted | the page looked too simple, and more beautiful is not something you can check, so we wrote exact rules |
| 3 Tokens | no cover colours | three cover colours, a highlight colour, a book radius and book shadows | the new design needs colours with measured contrast |
| 7 Criteria | 9 | 11, with the book shape and reduced motion | so that the new design can be checked |
| 3 Tokens and 5 Cards | the dark cover border used the normal border colour | a new token only for the cover border | Version B used a dark class here, and that breaks our token rule |

## Code we did not understand at first (and what we found out)

1. …
2. …

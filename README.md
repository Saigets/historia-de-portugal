# History of Portugal

A school HTML project for the HGP subject (História e Geografia de Portugal), grades 5–6. The site content is in Russian.

- **`index.html`** — main page: an icon timeline of eras (from prehistory to joining the EEC in 1986), a map of Portugal that highlights the places of the selected era, a short geography overview and the list of research pages.
- **`temas/`** — research pages on individual topics:
  - `pombal.html` — how the Marquis of Pombal governed (textbook pp. 32–35);
  - `inquisicao.html` — the Inquisition and religious intolerance (textbook pp. 26–27).
- **`css/tema.css`, `js/tema.js`** — shared styles and logic for topic pages: true-scale timeline, vocabulary table, quiz, fill-in story and flashcards.

## How to open

Open `index.html` in a browser. No server or build step is needed.

## How to add a new topic

1. Copy `temas/inquisicao.html` to a new file, for example `temas/descobrimentos.html`.
2. Rewrite the text sections and the `window.TEMA` object at the bottom: `cats`, `tl`, `voc`, `quiz`, `bank`, `story`, `cards`. Change the back links to `../index.html#descobrimentos`.
3. In `js/data.js`, add an entry to `PT.research` and add `research: 'temas/descobrimentos.html'` to the matching era in `PT.periods` (or add a new era there).

### Content rules

- Write explanations in your own words; facts and dates are fine, copied textbook paragraphs are not.
- Textbook questions go into the quiz with answer options. The page tells whether an answer is right and points to the source to re-read, but does not show the right answer.
- The fill-in exercise is our own text that uses the textbook's key words.
- Always name the textbook pages and sources used.

## Sources

HGP 6 textbook (Areal Editores), topic 4.1 "Portugal no século XVIII"; well-known dates of Portuguese history. The map is schematic.

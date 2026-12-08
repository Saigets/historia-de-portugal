# History of Portugal

A school HTML project for the HGP subject (História e Geografia de Portugal), grades 5–6. The site content is in Russian.

- **`index.html`** — main page: an icon timeline of eras (from prehistory to joining the EEC in 1986), a map of Portugal that highlights the places of the selected era, a short geography overview and the list of research pages.
- **`temas/`** — research pages on individual topics. Currently: `pombal.html` — "How the Marquis of Pombal governed".

## How to open

Open `index.html` in a browser. No server or build step is needed.

## How to add a new research page

1. Put the page into `temas/` (for example `temas/descobrimentos.html`) and add a link back: `../index.html#descobrimentos`.
2. In `js/data.js`, add an entry to `PT.research`.
3. To show a star and an "Open research" button on the timeline, add `research: 'temas/descobrimentos.html'` to that era in `PT.periods`.

Eras, map places, rivers and geography cards all live in `js/data.js`.

## Sources

HGP 6 textbook (Areal Editores), topic 4.1 "Portugal no século XVIII", pp. 32–35; well-known dates of Portuguese history. The map is schematic.

# Lynn Truong: portfolio

Live at https://lynntruong.github.io

| File | What it is |
|---|---|
| `index.html` | Home |
| `analytics.html` | Marketing & client analytics, break-even ROAS calculator |
| `content.html` | Content strategy and copy work |
| `data.html` | List of data stories |
| `stories/` | One page per data story |
| `data/` | Data and Python files behind the stories |
| `assets/site.css`, `assets/site.js` | Shared look, language toggle and charts |
| `choir/` | Separate page for St Anthony Choir |
| `stocks/` | Chip Stock Check. `stocks/data.js` holds every number and note, `stocks/index.html` is the design |

## Add a weekly story

1. Copy `stories/_template.html` to a new name, such as `stories/my-story.html`. The template is never published, because GitHub Pages skips files that start with `_`.
2. Fill in the question, the data, the insight and what you would do.
3. In `data.html`, find `NEW STORY`, copy a card and point it to the new page.

Vietnamese text sits in `data-vi="..."`. Stories are in English only.
To change a colour everywhere, edit the top of `assets/site.css`.

## When you change `assets/site.css` or `assets/site.js`

Change the `?v=...` value after the file name in every page, including `stories/_template.html`. Browsers keep old copies of these files, and a new value makes them load the latest one.

## Check the choir page links

`python3 choir/_check_links.py listing.json` compares every file on the choir page with a saved list of the choir's Drive folder. Add `--youtube` to check the YouTube links too. The top of the file says how to get the list. Never commit the list, because it holds email addresses.

## When you update `stocks/`

Change `stocks/data.js` only, then change the `?v=...` date after `data.js` in `stocks/index.html`. Never edit old rows in `LOG`.

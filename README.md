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

## Add a weekly story

1. Copy `stories/_template.html` to a new name, such as `stories/my-story.html`. The template is never published, because GitHub Pages skips files that start with `_`.
2. Fill in the question, the data, the insight and what you would do.
3. In `data.html`, find `NEW STORY`, copy a card and point it to the new page.

Vietnamese text sits in `data-vi="..."`. Stories are in English only.
To change a colour everywhere, edit the top of `assets/site.css`.

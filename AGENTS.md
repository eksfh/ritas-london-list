# AGENTS.md

## Project Rules

This is a pure static website.

Use:

- `index.html`
- `styles.css`
- `app.js`
- `data/places.js`

Do not use:

- React
- Vite
- npm
- modules
- imports
- package managers
- build tools

The website must work by opening `index.html` directly in a browser.

Do not change data files unless explicitly asked.

## Important Files

- `index.html`: page structure
- `styles.css`: visual styling
- `app.js`: rendering, search, filters, and interactions
- `data/places.js`: final website data source
- `data/places_researched.csv`: reviewed master CSV
- `data/places_editable.csv`: cleaned CSV

## Current Page Order

1. Hero
2. Top Picks
3. Filters
4. Results grid

## Design Status

The final visual direction is not decided yet.

Do not assume a specific visual style. Do not automatically apply purple, dreamy, romantic, fantasy, cute, neon, or overly decorative styles.

The user is still exploring the final look.

## Known Design Dislikes

- Overly dreamy or romantic visuals
- Bright purple or saturated lavender
- Stiff fonts
- Generic dashboard style
- Overdesigned cards
- Broad redesigns that change too much at once

## Editing Rules

- Make small scoped changes.
- Change only the requested section.
- Preserve existing IDs used by `app.js` unless absolutely necessary.
- Keep filtering/search behavior working.
- Create a backup before major visual changes.
- Summarize files changed after each task.

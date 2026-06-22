# Rita in London

## Project Summary

Rita in London is a warm editorial personal London food guide inspired by Zara's Tokyo List. The site should feel like a carefully curated personal collection rather than a directory: spacious, readable, intimate, and useful.

The finished website must be a pure static site that opens directly from `index.html` and runs with plain HTML, CSS, and JavaScript.

## Hard Constraints

- Do not require the user to use the terminal.
- Do not require npm, Vite, React, build steps, package installation, bundlers, or frameworks.
- Do not depend on a local development server.
- The website must work by opening `index.html` in a browser.
- Keep the implementation simple and inspectable.
- Use the existing `ldn.csv` file in the project root as the source data.

## Source Data

The project root contains `ldn.csv`, exported from Google Maps Takeout.

Current CSV columns are in Chinese:

- `标题`: place name
- `网址`: Google Maps URL
- `记事`: note
- `标签`: original tag
- `评论`: comment

The CSV currently has the column order:

```csv
标题,记事,网址,标签,评论
```

## Final Place Schema

Each place used by the website should be represented with this schema:

```js
{
  id,
  name,
  googleMapsUrl,
  type,
  cuisine,
  area,
  rating,
  ratingCount,
  price,
  topPick,
  note,
  address
}
```

Allowed `type` values:

- `restaurant`
- `cafe`
- `bakery`
- `dessert`
- `bar`
- `other`

## Data Transformation Guidance

Map the CSV fields into the final schema as follows:

- `标题` -> `name`
- `网址` -> `googleMapsUrl`
- `记事` and/or `评论` -> `note`
- `标签` -> can help infer `type`, `cuisine`, `area`, or `topPick`

Generate `id` values from the place name using a stable slug, for example `bob-bob-ricard-soho`.

For fields that are not available in the CSV, use empty or neutral values until manually enriched:

- `cuisine`: empty string unless known
- `area`: `Unknown` unless known
- `rating`: `null` unless known
- `ratingCount`: `null` unless known
- `price`: empty string unless known
- `topPick`: `false` unless clearly marked
- `address`: empty string unless known

The implementation may either:

- Load and parse `ldn.csv` in the browser with JavaScript, or
- Use a hand-created static JavaScript data file derived from `ldn.csv`

Because the site must open directly from `index.html`, prefer an approach that works reliably from the local filesystem. If browser security blocks local CSV fetching, use an inline or separate static JavaScript data file instead.

## Website Goal

Build an elegant personal guide where visitors can search, filter, browse, and open saved London places in Google Maps.

The site should make the collection feel personal and editorial, while keeping the interactions fast and obvious.

## Required UI Content

Site title:

```text
Rita's London List
```

Subtitle:

```text
A personal collection of restaurants, cafés, bakeries, bars, hidden gems, and everything in between.
```

## Required UI Features

- Hero section with stats
- Search bar
- Category filters:
  - All
  - Top Picks
  - Restaurants
  - Cafés
  - Bakeries
  - Desserts
  - Bars
  - Other
- Area filters:
  - All Areas
  - Dynamically include areas from data
- Place cards
- Each place card opens its Google Maps link in a new browser tab
- Mobile responsive layout

## Visual Direction

The visual language should be warm, editorial, and personal.

Required design traits:

- Warm ivory background
- Serif title
- Muted red accent
- Black selected filter pills
- Thin borders
- Spacious editorial layout
- Clean, readable cards
- Mobile responsive without crowding

Avoid making the site feel like a generic SaaS dashboard or a heavy app shell. It should feel more like a refined personal city guide.

## Suggested File Structure

Keep the project small:

```text
index.html
styles.css
script.js
ldn.csv
```

If a static data file is needed:

```text
places.js
```

## Interaction Details

Search should match across useful place fields, such as:

- name
- type
- cuisine
- area
- note
- address

Category filters should combine with search and area filters.

Area filters should be derived from available `area` values and should hide `Unknown` only if that creates a better experience.

Stats in the hero can include:

- Total places
- Number of top picks
- Number of areas
- Number of categories represented

## Definition of Done

The project is complete when:

- `index.html` opens the site directly in a browser.
- No terminal command, build step, or package installation is required.
- The site uses data from `ldn.csv` or a static data file derived from it.
- Search works.
- Category filters work.
- Area filters work.
- Place cards render correctly.
- Clicking a card opens Google Maps in a new tab.
- The layout is polished on desktop and mobile.
- The visual style matches the warm editorial direction.

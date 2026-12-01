# Tech Evolution

A responsive, browser-based showcase exploring how technology has evolved across websites, operating systems, programming languages, video editing tools, and games.

## Features

- Side-by-side historical and present-day technology pages
- Visual timelines and curated examples
- Interactive popups with additional context
- Responsive layouts for desktop and mobile
- Shared styling and popup behavior across the site

## Project Structure

| File | Purpose |
| --- | --- |
| `past-*.html` | Historical technology collections |
| `present-*.html` | Modern technology collections |
| `past-versions.css` | Shared historical-page styling |
| `present-versions.css` | Shared present-page styling |
| `common.js` | Popup image and grid-item setup |
| `popup-handler.js` | Popup open and close behavior |

## Getting Started

No build step or external package installation is required.

1. Clone the repository.
2. Open `present-websites.html` or another HTML page directly in a browser.
3. Alternatively, serve the project locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Content Areas

- Websites
- Operating systems
- Programming languages
- Video editing software
- Games

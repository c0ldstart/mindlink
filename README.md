# MindLink

MindLink is a local-first, browser-based knowledge workspace. Capture notes, organize them into collections, and connect related thoughts in an interactive graph.

## Features

- Create, edit, favorite, and delete notes
- Connect notes and inspect their relationships
- Interactive graph powered by Cytoscape.js
- Search across titles, content, and tags
- Organize notes into collections
- Dark Obsidian-inspired interface with light theme
- Local persistence with `localStorage`
- Export your knowledge base as JSON
- Responsive layout for desktop and mobile

## Run locally

No build tools required.

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For the most reliable local development experience, serve the folder with a static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Tech stack

- HTML, CSS, JavaScript
- [Cytoscape.js](https://js.cytoscape.org/) for graph visualization
- Browser `localStorage` for persistence
- Google Fonts: Inter and DM Mono

## Project structure

```text
MindLink/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── graph.js
│   └── storage.js
└── README.md
```

## Data & privacy

Your notes are stored in the browser on your device. Nothing is sent to a MindLink server. Use **Export** in the sidebar to create a JSON backup. Clearing browser storage will remove locally saved data.

## Roadmap

- [ ] Markdown preview and formatting toolbar
- [ ] Drag-to-connect graph relationships
- [ ] Import JSON backups
- [ ] Keyboard shortcut reference
- [ ] Graph filters by collection and tag
- [ ] Optional encrypted backup

## License

MIT

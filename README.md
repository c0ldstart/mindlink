# MindLink

### Your thoughts, connected.

MindLink is a personal knowledge graph that helps you capture ideas, organize notes, and connect related thoughts in one interactive space.

Instead of keeping information trapped in isolated documents, MindLink lets you visualize how your ideas relate to each other. Create notes, build connections, explore your knowledge graph, and gradually turn scattered thoughts into a connected system of knowledge.

---

## Preview

> A personal workspace for ideas, notes, and connections.

**Design philosophy:** MindLink uses a vintage 1990s editorial/workstation aesthetic: warm paper tones, ink-dark outlines, cobalt and rust accents, and a mix of serif display text with monospaced labels. The interface favors clear hierarchy, compact navigation, and tactile rectangular controls over gradients and decoration, keeping notes and their connections easy to scan.

---

## Features

- **Interactive Knowledge Graph** — Explore, select, and drag connected notes in a built-in SVG graph; pan and zoom without external libraries.
- **Note Management** — Create, edit, favorite, and delete thoughts, with confirmation before deletion.
- **Visual Connections** — Connect related notes to build your personal knowledge network.
- **Collections** — Organize thoughts into collections.
- **Favorites** — Keep important ideas within easy reach.
- **Instant Search** — Find notes without manually browsing through them.
- **Graph Controls** — Collapse the graph section, fit or reset its layout, and zoom with Ctrl/Command + scroll.
- **Flexible Workspace** — Collapse the sidebar, edit the workspace name, and use the slide-in note editor.
- **Local-Only Storage** — Notes and workspace preferences stay in browser `localStorage`; a Content Security Policy blocks outbound connections. No backend, API, or database is used. Stored data and exported JSON are not encrypted.
- **JSON Export** — Export your knowledge for backup or future use.
- **Responsive Interface** — Scrollable layout for desktop and smaller screens.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Application logic and interactions |
| SVG | Dependency-free knowledge graph rendering |
| LocalStorage | Browser-based notes and preference persistence |

No frontend framework, build tools, backend server, API, database, or external runtime dependencies. MindLink runs in the browser with vanilla JavaScript and browser APIs.

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/c0ldstart/mindlink.git
```

### 2. Enter the project directory

```bash
cd mindlink
```

### 3. Start a local server

Using Python:

```bash
python -m http.server 8000
```

### 4. Open MindLink

Visit:

```text
http://localhost:8000
```

You can also use the Live Server extension in VS Code.

---

## Project Structure

```text
MindLink/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── app.js
│   ├── graph.js
│   └── storage.js
│
└── README.md
```

---

## How It Works

MindLink treats every note as a node in a graph.

- Create a thought to add a new node.
- Connect two thoughts to establish a relationship.
- Select a node or note card to open its content in the slide-in editor.
- Use collections and favorites to organize your ideas.
- Drag nodes, pan the graph, and use Ctrl/Command + scroll to zoom and explore relationships.

Notes and workspace preferences are stored locally in your browser. They are not synchronized between devices or backed up to a cloud service. Use JSON export to create a backup.

---

## Roadmap

MindLink is a project that can grow into a more powerful personal knowledge management tool.

Potential future improvements:

- [ ] Markdown editor
- [ ] Automatic connection suggestions
- [ ] Import notes from JSON
- [ ] Tags and advanced filtering
- [ ] Graph clustering and relationship types
- [ ] Custom graph layouts
- [ ] Keyboard shortcuts
- [ ] Cloud synchronization
- [ ] Cross-device support

---

## Contributing

Ideas, feedback, and contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request.

For major changes, open an issue first to discuss what you would like to improve.
[CONTRIBUTING](CONTRIBUTING.md)

---

## License

Read [LICENSE](MITLICENSE.md)

---

<p align="center">
  **MindLink**
  <br/>
  <sub>Think freely. Connect everything.</sub>
</p>

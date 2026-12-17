# MindLink

### Your thoughts, connected.

MindLink is a personal knowledge graph that helps you capture ideas, organize notes, and connect related thoughts in one interactive space.

Instead of keeping information trapped in isolated documents, MindLink lets you visualize how your ideas relate to each other. Create notes, build connections, explore your knowledge graph, and gradually turn scattered thoughts into a connected system of knowledge.

---

## Preview

> A personal workspace for ideas, notes, and connections.

**Design philosophy:** Inspired by the simplicity of modern note-taking tools and the visual approach of knowledge graph applications.

---

## Features

- **Interactive Knowledge Graph** — Explore your notes as connected nodes using Cytoscape.js.
- **Note Management** — Create, edit, and delete thoughts from one workspace.
- **Visual Connections** — Connect related notes to build your personal knowledge network.
- **Collections** — Organize thoughts into collections.
- **Favorites** — Keep important ideas within easy reach.
- **Instant Search** — Find notes without manually browsing through them.
- **Graph Controls** — Zoom, fit, reset, and explore your knowledge graph.
- **Dark & Light Themes** — Switch between visual themes.
- **Local Persistence** — Your notes are saved in your browser using localStorage.
- **JSON Export** — Export your knowledge for backup or future use.
- **Responsive Interface** — Designed to work across desktop and smaller screens.

---

## Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Application logic and interactions |
| Cytoscape.js | Interactive graph visualization |
| localStorage | Browser-based data persistence |

No frontend framework. No build tools. Just vanilla JavaScript.

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/mindlink.git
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
- Select a node to view and edit its content.
- Use collections and favorites to organize your ideas.
- Explore the graph to discover relationships between different thoughts.

Your data is stored locally in your browser. It is not automatically synchronized between devices or backed up to a cloud service.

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
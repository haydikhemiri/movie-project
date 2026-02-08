# Movie Explorer

A minimal **Movie App** that displays films as UI cards with search and genre filtering. Built with **HTML**, **CSS**, and **JavaScript** (no frameworks).

![Movie Explorer](https://img.shields.io/badge/HTML-CSS-JS-informational)

---

## Features

- **Movie cards**: Each film is shown in a card with poster, title, year, rating, short description, and genres.
- **Search**: Filter movies by title or genre using the search bar (debounced for smooth typing).
- **Genre filters**: Click genre tags to show only movies in that genre; click again to clear.
- **Responsive layout**: Grid of cards adapts to screen size; single column on small screens.
- **Accessibility**: Semantic HTML, ARIA where useful, keyboard support (Escape clears search).

---

## Project structure

```
projet2 movie/
├── index.html    # Main page structure
├── styles.css    # Layout and card styling
├── script.js     # Movie data and filtering logic
├── README.md     # This file
└── PROJECT_SPEC.md
```

---

## How to run

1. Clone or download this folder.
2. Open `index.html` in a browser (double-click or “Open with” your browser).
3. Or use a local server, e.g.:
   - **VS Code**: Install “Live Server” and “Open with Live Server” on `index.html`.
   - **Node**: `npx serve .` then open the URL shown.
   - **Python**: `python -m http.server 8000` then open `http://localhost:8000`.

No build step or dependencies required.

---

## Tech stack

| Part      | Tech        |
|----------|-------------|
| Markup   | HTML5       |
| Styling  | CSS3 (variables, Grid, Flexbox) |
| Logic    | Vanilla JavaScript (ES6+) |
| Fonts    | Google Fonts (Outfit, Playfair Display) |
| Images   | TMDB poster URLs (for demo) |

---

## Customization

- **Add/change movies**: Edit the `movies` array in `script.js` (each item: `title`, `year`, `rating`, `genre`, `description`, `poster`).
- **Colors/theme**: Adjust CSS custom properties in `:root` in `styles.css` (e.g. `--accent`, `--bg-dark`).
- **Layout**: Change `grid-template-columns` in `.movies` in `styles.css` to tweak card grid.

---

## License

This project is for learning purposes (GoMyCode / Interaction with AI). Movie data and poster images are used for demonstration; refer to TMDB terms for production use.

---

## Author

Built as part of the **Interaction with AI** module — Movie App with UI cards.

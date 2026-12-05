# Ravi Kumar — Developer Portfolio

Personal portfolio website presenting my engineering experience, selected projects, technical skills, education, and contact details.

## Live Website

[Visit the portfolio](https://ravikr08.github.io/portfolio/)

## Overview

The site is intentionally lightweight: it is built with plain HTML, CSS, and JavaScript, with no frontend framework, package installation, or build step.

It includes:

- **About:** A short introduction and current professional focus.
- **Experience:** Work history and selected engineering contributions.
- **Projects:** Project summaries, technology stacks, and links to source code or live demos.
- **Journey timeline:** A visual timeline combining projects, roles, and education.
- **Skills and education:** A concise overview of technical skills and academic background.
- **Theme control:** Light and dark themes with the selected preference saved in the browser.
- **Responsive navigation:** Layout and navigation behavior adapted for smaller screens.

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- SVG for the interactive journey timeline
- GitHub Pages

## Project Structure

```text
portfolio/
├── index.html   # Page structure and static content
├── style.css    # Layout, responsive styles, and theme tokens
├── script.js    # Project/work/education data and UI behavior
└── README.md
```

## Run Locally

No dependencies or build tools are required.

Clone the repository:

```bash
git clone https://github.com/ravikr08/portfolio.git
cd portfolio
```

Open `index.html` directly in a browser, or start a local static server:

```bash
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## Updating Portfolio Content

Frequently updated content is kept in the data arrays near the top of `script.js`.

### Projects

Edit the `PROJECTS` array to:

- Add or update a project.
- Set `show: false` to hide a project without deleting its data.
- Set `end: null` for an ongoing project.
- Set `chart: null` to keep a project in the project list but omit it from the journey timeline.
- Adjust `chart.level` and `chart.side` when timeline labels need repositioning.

### Work and Education

- Update the `JOBS` array for work history.
- Update the `EDUCATION` array for education entries.

The Projects section and journey chart are rendered from these data structures.

## Deployment

The site is configured as a static website and can be hosted on GitHub Pages or another static hosting provider. There is no build command; publish the repository's static files.

## Repository

[View the source code](https://github.com/ravikr08/portfolio)

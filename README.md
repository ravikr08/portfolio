###  https://ravikr08.github.io/portfolio/
# ravikumar.dev

## Live project

- **VoxTales:** [Open the live application](https://voxtales-210694376316.asia-south2.run.app/)
- **Source code:** [ravikr08/voxtales](https://github.com/ravikr08/voxtales)


Personal portfolio for Ravi Kumar. Plain HTML, CSS and JavaScript: no build step, no dependencies.

```
index.html   page structure and static content (work, skills, education, contact)
style.css    all styles; colours are tokens at the top (light and dark)
script.js    project data, the journey chart, nav, theme toggle, copy email
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .        # or: python3 -m http.server
```

## Edit projects

Projects live in the `PROJECTS` array at the top of `script.js`. They render both in the
Projects section and as points on the journey chart.

- Add a project: copy an existing object and change the fields.
- Hide a project without deleting it: set `show: false`.
- Keep a project in the list but off the journey chart: set `chart: null`.
- If two chart labels overlap, change `chart.level` (1 = low row, 2 = high row) or `chart.side` (`"left"` / `"right"`).

Jobs (`JOBS`) and degrees (`EDUCATION`) for the chart are defined just below.

## Deploy

Any static host works. For example:

- **GitHub Pages:** push to a repo, then Settings → Pages → deploy from the `main` branch root.
- **Cloudflare Pages / Netlify / Vercel:** import the repo, no build command, output directory `/`.
- Point `ravikumar.dev` at the host using its custom-domain instructions.

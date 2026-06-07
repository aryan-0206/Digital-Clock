Digital Clock

A sleek and modern digital clock web application featuring animated circular progress bars for hours, minutes, and seconds, plus a rotating date display.

## Overview

- **Static site**: Pure HTML/CSS/JS, no backend required.
- **Render-ready**: Includes a `render.yaml` blueprint for deploying as a Static Site on Render.

## Files

- `index.html` — main page
- `style.css` — styles
- `script.js` — clock logic

## Quick Setup — Push to GitHub

1. Create a new GitHub repository (name it `digital-clock` or your choice).
2. From your project root, run:

```bash
git init
git add .
git commit -m "Initial commit: Digital Clock"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Replace `<your-username>` and `<your-repo>` with your GitHub account and repo name.

## Deploy to Render (Static Site)

Option A — Quick (recommended):

1. Go to https://dashboard.render.com and sign in.
2. Click "New" → "Static Site".
3. Connect your GitHub account and select the repository you pushed.
4. For **Publish directory**, use `/` (project root). Leave build command blank.
5. Create the site — Render will build and serve the static `index.html`.

Option B — Blueprint (automated):

If you keep `render.yaml` in the repo Render will auto-detect a blueprint when creating the service from the dashboard. The included `render.yaml` defines a static site named `digital-clock` and publishes from the repo root.

## Local Testing

You can preview locally by opening `index.html` in your browser, or run a simple static server (Python):

```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000
```

## Notes

- If you need HTTPS environment variables or custom domain, configure these in the Render dashboard.
- To redeploy after changes, just `git add`, `commit`, and `git push` to `main`.

---

If you want, I can push these changes for you (I will need a GitHub token and permission) or walk you through the dashboard steps.


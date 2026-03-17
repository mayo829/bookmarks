# Bookmarks

A fast, minimal, and modern bookmark manager deployed on GitHub Pages.

## Features

- **Instant search** with fuzzy matching across titles, descriptions, tags, and categories
- **Category filtering** via the sidebar
- **Dark/Light mode** with system preference detection
- **Add Bookmark helper** — generates a ready-to-paste code snippet
- Collapsible categories and subcategory grouping
- Favicon auto-loading
- Keyboard shortcuts: `⌘K` to focus search, `Esc` to clear

## Adding a Bookmark

1. Click **Add bookmark** in the sidebar (or the button on mobile)
2. Fill in the form — a code snippet will be generated
3. Copy the snippet and paste it into `src/data/bookmarks.ts` inside the `bookmarks` array
4. Push to `main` — GitHub Actions will auto-deploy

## Local Development

```bash
npm install
npm run dev
```

## Deployment

### 1. Create a GitHub repository

Create a new repo (e.g., `bookmarks`) and push this project to it.

### 2. Configure GitHub Pages

In the repo settings, go to **Pages → Source** and select **GitHub Actions**.

### 3. Set the correct base path

If your repo is **not** a `username.github.io` root repo, update `vite.config.ts`:

```ts
base: '/your-repo-name/',
```

Then push to `main` — the site will be live at:
`https://username.github.io/your-repo-name/`

### One-time setup commands

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

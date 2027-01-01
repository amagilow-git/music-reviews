# Liner Notes — Music Review Blog

A static music review blog built with [Astro](https://astro.build/).

## Features

- **Typed review metadata** via Astro Content Collections (`artist`, `album`, `label`, `release_year`, `format`, optional `author` and `section`).
- **Editorial sections:** *Ever Fallen in Love (With a Record You Shouldn't've)*, *Law of Ruins*, and *The Creator Has a Master Plan* under `/sections/<slug>/`.
- **Editorial review layout** with album cover art and a structured metadata card.
- **Google AdSense placeholders** above and below each review body (`src/components/AdBanner.astro`).
- **RSS feed & sitemap** built in via `@astrojs/rss` and `@astrojs/sitemap`.
- **Self-hosted Atkinson typography** with zero external network requests.

## Adding a New Post

Copy one of the starter templates in `templates/` into `src/content/blog/` and rename it (for example, `src/content/blog/artist-album.md`):

- `templates/ever-fallen-in-love.md` → **Ever Fallen in Love (With a Record You Shouldn't've)** (`section: 'dating-the-record'`)
- `templates/law-of-ruins.md` → **Law of Ruins** (`section: 'revisit-or-missed-it'`)
- `templates/the-creator-has-a-master-plan.md` → **The Creator Has a Master Plan** (`section: 'music-history'`)

Example frontmatter:

```md
---
title: 'Artist Name — Album Title'
description: 'One-sentence summary of the record.'
pubDate: 'Dec 20 2026'
heroImage: '../../assets/album-cover.jpg'
artist: 'Artist Name'
album: 'Album Title'
label: 'Record Label'
release_year: 2026
format: 'LP (180g Gatefold)'
author: 'Your Name'
section: 'dating-the-record'
---

Your post text here.
```

Valid `section` values:
- `'dating-the-record'` — Ever Fallen in Love (With a Record You Shouldn't've)
- `'revisit-or-missed-it'` — Law of Ruins
- `'music-history'` — The Creator Has a Master Plan

Only `title`, `description`, and `pubDate` are required—album metadata fields (`artist`, `album`, `label`, `release_year`, `format`) are optional so *The Creator Has a Master Plan* essays can cover a genre, label, or era without naming one single record.

## Enabling Google AdSense

Open `src/components/AdBanner.astro` and replace the `.ad-banner-placeholder` markup inside the component with your Google AdSense `<script>` and `<ins class="adsbygoogle">` snippet.

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start local dev server at `localhost:4321`  |
| `npm run build`   | Build production static site to `./dist/`   |
| `npm run preview` | Preview the production build locally        |

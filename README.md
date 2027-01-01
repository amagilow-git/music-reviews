# Liner Notes — Music Review Blog

A static music review blog built with [Astro](https://astro.build/).

## Features

- **Typed review metadata** via Astro Content Collections (`artist`, `album`, `label`, `release_year`, `format`, `rating`).
- **Editorial review layout** with album cover art, structured metadata card, and a 10-point visual score bar.
- **Google AdSense placeholders** above and below each review body (`src/components/AdBanner.astro`).
- **RSS feed & sitemap** built in via `@astrojs/rss` and `@astrojs/sitemap`.
- **Self-hosted Atkinson typography** with zero external network requests.

## Adding a New Review

Create a Markdown file in `src/content/blog/` (for example, `src/content/blog/artist-album.md`):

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
rating: 8.6
---

Your review text here.
```

All fields except `updatedDate` and `heroImage` are validated by `src/content.config.ts`.

## Enabling Google AdSense

Open `src/components/AdBanner.astro` and replace the `.ad-banner-placeholder` markup inside the component with your Google AdSense `<script>` and `<ins class="adsbygoogle">` snippet.

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start local dev server at `localhost:4321`  |
| `npm run build`   | Build production static site to `./dist/`   |
| `npm run preview` | Preview the production build locally        |

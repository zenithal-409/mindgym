<div align="center">

# The Mind Gym

**Train your brain like a muscle — a static, no-tracking training system for the mind.**

[![Live site](https://img.shields.io/badge/live-site-2ea44f?logo=githubpages&logoColor=white)](https://zenithal-409.github.io/mindgym/)
![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![Static site](https://img.shields.io/badge/static-site-2ea44f) ![GitHub Actions](https://img.shields.io/badge/Actions-2088FF?logo=githubactions&logoColor=white)

[![Stars](https://img.shields.io/github/stars/zenithal-409/mindgym?style=flat&logo=github&label=stars)](https://github.com/zenithal-409/mindgym/stargazers) [![Last commit](https://img.shields.io/github/last-commit/zenithal-409/mindgym?style=flat)](https://github.com/zenithal-409/mindgym/commits)

[Live site](https://zenithal-409.github.io/mindgym/) · [Quick start](#quick-start) · [How it works](#how-it-works) · [Features](#features)

</div>

---

The gym has **41 mental models, 84 exercises across 7 muscle groups, 17 brain
regions and a 2,279-technique database** across 30 domains. Every exercise links
to the region it trains, and every region links back to its exercises.

It is fully static, works offline as an installable PWA, and tracks nothing.

## Features

| | Feature | What it does |
| --- | --- | --- |
| 🧠 | **Interactive brain map** | Tap a region to see what it does and how to train it. |
| 🏋️ | **84 exercises** | Tiered Beginner → Advanced across seven muscle groups. |
| 📚 | **2,279 techniques** | Thirty domains, each with its own database page. |
| 📴 | **Offline by default** | PWA plus service worker; no requests after the first load. |

## How it works

The site is a static Astro shell over plain JavaScript data:

1. `public/database/` holds the technique catalog and its 30 domain files.
2. `src/pages/` renders the home map, models, gym, anatomy, games, program and
   database views.
3. A service worker caches the shell and data for offline use.
4. Everything uses relative paths, so any static host works.

```mermaid
flowchart LR
  A[public/database/] --> B[Astro pages]
  C[src/raw/ fragments] --> B
  B --> D[static shell]
  D --> E[service worker]
  E --> F[offline PWA]
```

## Quick start

**Install and run**

```bash
npm install
npm run dev
```

**Production build**

```bash
npm run build
npm run preview
```

## Project structure

```text
src/pages/        home, models, gym, anatomy, games, program, database
public/database/  technique catalog + 30 domain files
public/           icons, manifest, service worker
src/raw/          source fragments for generated pages
```

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages
through `.github/workflows/deploy.yml`:

**https://zenithal-409.github.io/mindgym/**

The output is fully static — no server, no database, no runtime environment
variables.

## Sources

Mental models are adapted from [Mental Models Box](https://www.mentalmodelsbox.com/);
the training system is adapted from [OmniMind](https://zenithal-409.github.io/personal/mind).

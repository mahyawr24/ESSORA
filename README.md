# ESSORA

An editorial-style perfume discovery website built around curated fragrance presentation and an elegant browsing experience.

## Overview

ESSORA is a frontend portfolio project exploring how visual identity and product presentation can support fragrance discovery. The current homepage presents a curated set of fragrance highlights through a responsive carousel.

## Current features

- Editorial-inspired visual design
- Responsive homepage layout
- Interactive fragrance carousel with previous / next controls and pagination
- Dedicated Discover and Explore page layouts

## Tech stack

- HTML5
- CSS3
- Vanilla JavaScript

## Repository structure

```text
ESSORA/
├── assets/
│   └── images/
├── css/
│   ├── style.css
│   ├── discover.css
│   └── explore.css
├── data/
│   └── perfumes.json
├── js/
│   ├── carousel.js
│   └── main.js
├── index.html
├── discover.html
└── explore.html
```

The homepage currently loads `js/carousel.js` for carousel interactions. The existing `js/main.js` file is not loaded by the homepage and needs a separate cleanup before it is reused.

## Run locally

The current frontend does not require a build step.

```bash
git clone https://github.com/mahyawr24/ESSORA.git
cd ESSORA
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Project status

The frontend is a portfolio and learning project. Some navigation destinations and product experiences are still placeholders and require implementation.

## Author

Mahyar Shahlou

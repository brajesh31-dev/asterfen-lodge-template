# Asterfen Lodge Template
> A quiet, image-led website template for an imaginary alpine retreat.

[Live demo](https://brajesh31-dev.github.io/asterfen-lodge-template/) · [Customization](docs/customization.md) · [Accessibility](docs/accessibility.md) · [Asset notice](ASSETS.md)

![Original fictional lodge](assets/lodge.webp)

## Contents
- [Features](#features)
- [Run locally](#run-locally)
- [Architecture](#architecture)
- [Deploy](#deploy)
- [Limitations](#limitations)

## Features
| Feature | Behavior |
|---|---|
| Stay selector | Filters real example inventory by guest capacity |
| Inquiry | Validates room, occupancy, calendar dates and a 1–30 night stay |
| Estimate | Exact illustrative EUR price, local only |
| Export | Downloads the current validated inquiry as JSON |
| Gallery | Native modal, previous/next buttons, keyboard arrows and Escape |
| FAQ | Native progressive disclosure |
| Layout | Responsive editorial sections, mobile navigation, reduced motion |

## Run locally
No dependencies or build step. Serve the root with `python3 -m http.server 8000` and open localhost:8000. Run `node --test tests/*.test.mjs` and `node --check app.mjs`.

## Architecture
```mermaid
flowchart LR
  A[Room data] --> B[Capacity filter]
  A --> C[Inquiry model]
  D[Dates and guests] --> C
  C --> E[Validated estimate]
  E --> F[Local JSON export]
```
- `index.html`: semantic page and dialogs.
- `style.css`: responsive typographic layout and theming.
- `model.mjs`: pure dates, room inventory and price calculation.
- `app.mjs`: browser interaction, navigation, state and export.
- `assets/`: original fictional imagery in WebP.
- `tests/`: deterministic model tests.

## Deploy
Enable Pages with GitHub Actions as the source. The included workflow publishes the static folder following source checks. No registry, server or credentials required for the demo.

## Limitations
This is a fictional property; imagery is generated, prices are illustrative, there is no availability check, payment, reservation, tracking or message transmission. A real hospitality business must connect its own verified booking service, pricing, privacy and accessibility reviews.

Original code by Brajesh Kumar, MIT.

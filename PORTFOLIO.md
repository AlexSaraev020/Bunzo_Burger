---
name: Bunzo Burger
subtitle: A concept quick-service counter — a menu board, a tower you build yourself, a bag that survives a reload
description: A food-first concept site with an eight-line menu board, a build-your-own burger whose stack, sentence and price all come from the same state, and a combo bag persisted in localStorage. Vanilla HTML, CSS and JavaScript.
category: Concept site
stack:
  - HTML
  - CSS
  - JavaScript
  - WebP sprite layers
  - Google Fonts
status: live
year: 2026
role: Solo — concept, art direction, interface, interaction, deployment
cover: docs/portfolio/bunzo-hero.jpg
gallery:
  - docs/portfolio/bunzo-menu.jpg
  - docs/portfolio/bunzo-build.jpg
  - docs/portfolio/bunzo-plate.jpg
  - docs/portfolio/bunzo-bucket.jpg
  - docs/portfolio/bunzo-combos.jpg
  - docs/portfolio/bunzo-bag.jpg
  - docs/portfolio/bunzo-mobile.jpg
live: https://alexsaraev020.github.io/Bunzo_Burger/
repo: https://github.com/AlexSaraev020/Bunzo_Burger
tags:
  - concept-ui
  - food
  - vanilla-js
  - css-custom-properties
  - dialogs
  - accessibility
updated: 2026-12-01
---

## Overview

Bunzo is a concept site for a quick-service counter, built to be looked at rather than to sell
anything. One page, seven content sections and a closing call: a hero built around a burger stacked
seven layers deep, a menu board of eight lines, a shared bucket, a wrap-and-strips spread, a
build-your-own tower, three counter deals, and the Bunzo House with a counter search.

Every colour on the page was lifted off the food artwork itself — beef brown, cheddar yellow, fire
sauce orange, kraft cream — so the palette is not chosen, it is sampled. The page ground stays near
black because the plates are warm food knocked out onto transparency, and the cream sections are the
paper they are served on.

The menu names, prices, allergen lines and counter listings are invented sample content, and the
page says so in the footer.

## Problem

Fast-food sites are usually a hero photo, a grid of menu cards and a delivery CTA. That layout makes
the food small: the photographs become thumbnails inside boxes, and the interaction is a click
through to an ordering app the site does not own.

What the concept needed instead was a page where the artwork carries the design at the size the
artwork deserves, the ordering interaction happens on the page itself, and nothing depends on a
backend, a framework or a build step.

## Solution

The hero is not a photo with text over it. The burger is a full-height plate on the right and the
cross-section on the left: eleven colour bars, each one named and each one the width of that layer
in the real stack, so the reader can read the burger before reading the copy.

The menu board is a list, not a card grid. Hovering or tabbing a line paints that plate full-size in
the stage beside it, and the category chips filter the board. Opening a line gives the plate its own
dialog with tags, an allergen line, and a sauce choice priced into the order — the sauce is both the
page accent and a cart line.

The tower builder is the part that makes the concept work. Patties, cheese, sauce and extras are read
from one state object, and everything visible comes out of that same object: the layered stack drawn
from WebP sprites, the layer list (which removes exactly what the controls would), the one-sentence
summary, the price breakdown and the cart line. There is no second copy of the build to keep in step.

The combo bag is a native `<dialog>` persisted in `localStorage`, restored on the next visit with a
labelled notice, and the deal saving is worked out from what is actually in the bag rather than from
a fixed promotional price.

## Key features
- Eight menu lines with six category filters and a live hover preview stage
- Per-plate sauce choice, priced into the order, with allergen lines
- Build-your-own tower: 1–5 patties, cheese, sauce, two extras, with a live stacked preview, a layer list you can strip back, and a written price breakdown
- Combo bag with quantities, localStorage persistence, and deal saving computed from the bag
- Artwork gallery dialog with prev/next and arrow-key navigation
- Counter search across sample listings
- Keyboard path throughout: skip link, focus returned to the trigger on dialog close, `aria-live` on price, stack summary and results
- `prefers-reduced-motion` honoured; a `<noscript>` note explains what still reads without JavaScript

## Architecture

Three files and an image folder, no build step: `index.html`, `styles.css`, `app.js`, `assets/`. The
stylesheet is one `@layer` of layout primitives plus a block of custom properties for the palette,
type scale and motion timings; breakpoints re-flow those properties rather than overriding
components. Three hero background images are swapped by breakpoint instead of cropping one.

`app.js` is a single IIFE. The reveal animation and the section-tracked nav run first, before any
feature that can throw, and the page only hides content once the script has really started — a script
failure shows the whole page instead of leaving it transparent. Items, combos and store listings are
plain data at the top of the file, which is the swap-in point for real content.

The burger stack is composed from nine WebP layer sprites, each described in one config table by its
art size, the width it draws at, the rise it gives the layer above it, and its own slide and tilt. The
stack scales to its container from that table, so the builder preview and the layer list are painted
from the same source.

## Challenges

The builder was the hard part, and the difficulty was state rather than drawing. The stack preview,
the removable layer list, the summary sentence and the price all started as four separate renderers
that agreed most of the time. Making them all projections of one `state.build` is what stopped them
drifting.

The second was keeping the page readable when JavaScript fails. Reveals hide content, so they are
gated behind a class the script adds itself, the IntersectionObserver path has a fallback that shows
everything, and `localStorage` is wrapped so a blocked storage does not take the page with it.

## Future

There is no checkout, no account and no order backend, on purpose — this is a concept site, and the
bag ends at "Sent to the counter" with a line saying nothing was actually placed. Swapping the
invented `ITEMS`, `COMBOS` and `STORES` arrays for real data, and wiring the bag to a real ordering
endpoint, is the next step if the concept ever gets used.

# Bunzo — Stacked Seven Deep

A concept quick-service restaurant site: one page, no framework, no build step. The menu board, the
build-your-own tower and the combo bag all run in the browser from a single `app.js`.

Live: <https://alexsaraev020.github.io/Bunzo_Burger/>

**Bunzo is not a real restaurant.** The menu names, prices, allergen lines and counter listings are
invented sample content, and the page states this in its footer. The food artwork and the wordmark
are this project's own assets, and every colour on the page was sampled from them.

## Run it

Open `index.html`, or serve the folder statically:

```powershell
npx serve .
```

No install, no bundler, no dependencies.

## What is where

| | |
|---|---|
| `index.html` | the whole page: hero, menu board, bucket, spread, tower builder, deals, Bunzo House, and the three dialogs (plate view, artwork gallery, combo bag) |
| `styles.css` | one `@layer` of layout primitives, then the design: a block of custom properties for palette, type scale and motion timings, and the breakpoints that re-flow them |
| `app.js` | menu data, filtering, hover preview, plate dialog with per-plate sauce, tower builder, combo bag with `localStorage`, gallery, counter search, reveals and nav tracking |
| `assets/` | food plates, the wordmark, three hero backgrounds by breakpoint |
| `assets/layers/` | nine burger layer sprites the builder composes into a stack |
| `docs/portfolio/` | screenshots used by `PORTFOLIO.md` |
| `PORTFOLIO.md` | the project's entry on the [Signal Field](https://github.com/AlexSaraev020/My_Online_CV) portfolio |

## Editing the content

`ITEMS`, `COMBOS` and `STORES` sit at the top of `app.js`. Replace them with real data and the board,
the plate dialogs, the deals and the counter search follow. The layer sprites and their geometry live
in the `LAYER` table further down: art size, drawn width, the rise each layer gives the one above it,
and its own slide and tilt.

## Deploy

GitHub Pages publishes the `main` branch root directly — no build job, because there is nothing to
build. Push to `main` and the folder is the site.

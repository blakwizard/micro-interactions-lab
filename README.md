# Micro-interactions

A growing library of live micro-interactions for AI and SaaS products, by [Ibraheem Olasupo](https://dribbble.com/ibraheemolasupo). Each one is designed in Figma first, then built to play with. Nothing here is a video.

**Components:** AI chat input · Agent run card · Usage KPI card · ⌘K palette · Toast stack · Hold to delete · Upload dropzone · Copy and share · Invite teammates · Usage meter · Live cost ticker · Hold to pay · Chart range switch

## How it's put together

Plain HTML, CSS and JavaScript. There's no build step, so Vercel serves the folder as it is.

| Path | What it is |
| --- | --- |
| `index.html` | Home: a grid of live components that play on their own until you hover one and take over |
| `c/<slug>.html` | One page per component: the live component, its states, "Try it" and "Why it moves" |
| `assets/components.js` | The library data: names, copy, states and links. The home grid, filters and prev/next are built from this |
| `lab/` | The recording lab that runs every component. The site embeds it with `?embed&scene=…`. Open `/lab/` on its own for the full recording controls (H hides the bar, D plays the demo) |

## Adding a batch

1. Add the component's scene to `lab/index.html`.
2. Add an entry to `assets/components.js`.
3. Copy one of the `c/*.html` stubs and change `data-slug`, the title and the description.

The grid, filter counts and batch label update themselves.

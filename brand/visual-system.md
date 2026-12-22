# Visual system

[Brand guide](README.md) · [Page decisions](pages.md)

## Layout

The website uses a centered 1312 px frame. At full size, 56 px gutters leave 1200 px for content. The frame keeps navigation and reading pages aligned on wide displays. Use `var(--site-width)` from `app/globals.css` for the outer limit.

| Viewport | Side padding | Header | Navigation |
| --- | --- | --- | --- |
| Below 768 px | 16 px | 56 px | Menu |
| 768–1023 px | 32 px | 60 px | Menu |
| 1024–1279 px | 32 px | 60 px | Full row |
| 1280 px and up | 56 px | 60 px | Full row |

Align the header, footer, Get involved, feature grid and reading pages to those edges. Keep the FAQ narrower so the questions and expand controls stay close. Allow the sky and closing curve to bleed across the viewport. The browser demo scales to 77.4vw on desktop and stops at 1200 px.

## Type

The locally hosted fonts have separate jobs. Geist keeps labels and long passages clear. Instrument Serif marks a shift to a new homepage topic. Geist Mono distinguishes code and small labels.

| Role | Typeface | Size / line height | Detail |
| --- | --- | --- | --- |
| Hero | Geist Medium | 32 px / 1.1 | From 768 px use clamp(36px, 3.5vw, 68px) and balanced wrapping |
| Section heading | Instrument Serif | 32/38, 40/48, 48/56 px | Sizes change at 800 and 1000 px. Tracking −0.03 em |
| Serif subheading | Instrument Serif | 24/30 px | Tracking −0.02 em |
| Body | Geist | 18/27 px | Compact descriptions use 16/24 px |
| Navigation | Geist | 15 px | Keep links on one line |
| Caption | Geist Mono | 13/17 px | Uppercase, tracking 0.1 em |

## Color

Dark is the initial theme. The toggle updates `data-theme` on the document root and remembers `micro-theme` in local storage when available. Use semantic colors for surfaces and controls so both modes update together. Use ink on the page and background on ink for the primary action.

| CSS token | Light | Dark |
| --- | --- | --- |
| `--color-border` | `#0000001a` | `#ffffff24` |
| `--color-ink` | `#10131b` | `#f6f7ff` |
| `--color-accent` | `#2143cd` | `#a2b5ff` |
| `--color-highlight` | `#e6ebff` | `#233054` |
| `--color-glow` | `#315cf54d` | `#315cf55c` |
| `--color-hero-pale` | `#eef2ff` | `#1d2743` |
| `--color-background` | `#f6f7fb` | `#101218` |
| `--color-foreground` | `#000000d9` | `#edf0f9` |
| `--color-hero` | `#2f55f0` | `#162765` |
| `--color-hero-deep` | `#1d3ed1` | `#080f31` |
| `--color-hero-light` | `#dfe7ff` | `#243565` |
| `--color-card` | `#fff` | `#191c25` |

The last two hexadecimal digits of eight-digit values encode opacity. Check translucent colors over the actual background, especially the hero. Show current navigation with a line as well as color. Use visible keyboard focus and preserve hover contrast.

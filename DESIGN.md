# Design

One-page portfolio for a senior software engineer. Readers are hiring managers and recruiters who skim first and read second. The feel is calm and technical, like good product docs: plain type, one blue, generous space, real screenshots. Built on the site's existing blue and system font.

## Color

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | #ffffff | #111315 | Page background |
| `--surface` | #f5f6f8 | #1a1d21 | Screenshot frames, the fact strip, code chips |
| `--text` | #16181b | #eceef1 | Body and headings |
| `--muted` | #5b6169 | #a2a9b2 | Captions, dates, labels (4.5:1 or better on both backgrounds) |
| `--line` | #e3e6ea | #2a2f35 | Hairline dividers |
| `--primary` | #2a5a8c | #8fb8e3 | Links, the one button, focus ring |
| `--primary-ink` | #ffffff | #0d1b2a | Text on a primary button |

No accent color, no gradients. Status colors are not needed on this page.

## Typography

- Body and headings: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`.
- Labels, stack names and figures: `ui-monospace, "SF Mono", Consolas, monospace`, used small and sparingly.
- Scale (px / line height): 13/1.5 label, 15/1.55 caption, 17/1.65 body, 20/1.4 h3, 26/1.25 h2, 40/1.1 h1 (30 on phones).
- Weights: 400 body, 600 headings and labels.
- Line length: text column 680px (about 70 characters).

## Spacing

- 8px scale: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Section gap 96px desktop, 64px phone. Page padding 24px.
- Widths: text 680px, wide (screenshots, the fact strip) 960px.

## Shape and depth

- Radius: 6px on screenshots and the button, 999px on the photo. No other radii.
- No shadows. Screenshots sit on `--surface` with a 1px `--line` border.

## Components

- Links: `--primary`, underlined, 2px focus outline offset 3px.
- One primary button (Contact): filled `--primary`, 44px tall, hover darkens 8%, focus ring.
- Section label: mono 13px, uppercase, `--muted`, above each h2.
- Project entry: h3, one line of role and stack in mono `--muted`, two short paragraphs, then a short "Results" list of measured facts.
- Fact strip: three measured results in a row on desktop, stacked on phones. No cards, no icons.
- Nav: name on the left, text links and the theme toggle on the right, sticky on scroll with `--bg` behind it. Phones keep Work, Contact and the toggle.
- Theme toggle: a 40px outlined icon button, a moon in light mode and a sun in dark mode, which rotate and fade into each other on click (no motion under prefers-reduced-motion). Spoken name "Dark theme" with `aria-pressed`. `js/theme.js` sets `data-theme` on `<html>` before the first paint from the saved choice, else the system setting. Hidden when JavaScript is off.
- Capability filter: eight radio pills, four a row (two on phones), filtering `.project` rows by `data-groups` with `:has()`. Each project's tag line lists the same groups. The writing samples card closes the list and moves to the top (CSS `order`) when Technical writing is picked.
- Writing sample pages (`writing/`), linked from the samples card in the Work list: the same header, an "About this sample" box on `--surface`, then the article.
- All styles live in `css/site.css`, shared by every page.

## Imagery

- Real screenshots only, WebP, width and height set, lazy loaded, captioned.
- One round photo, 88px.
- No icons, no emoji, no illustrations, except the sun and moon of the theme toggle (inline SVG, drawn with `currentColor`).

# HeyPao — marketing site

React + Vite. Course data and an AI crew chief for trail and ultra runners.
Primary conversion goal: TestFlight beta signups.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Design system

Expedition/endurance editorial — not a SaaS product page.

| Token | Value | Use |
|---|---|---|
| `--ember` | `#EB6035` | CTAs, active states, elevation strokes, data highlights |
| `--ember-text` | `#B0421A` | **small text on light surfaces only** — `#EB6035` on bone is ~3:1 |
| `--ink` / `--ink-deep` | `#17161A` / `#111` | dark surfaces |
| `--bone` / `--bone-deep` | `#FAF7F4` / `#F2ECE6` | light surfaces |
| `--stone` / `--stone-soft` | `#6B6560` / `#9A938C` | secondary / tertiary text |
| `--slate`, `--forest` | `#24232A`, `#1B2420` | secondary dark surfaces |

**Type** — Archivo at `font-stretch: 88%` / weight 800 for poster headlines
(`.display`), Inter for body, JetBrains Mono with `tabular-nums` for every
number (`.num`). Distances, vertical and cutoffs always render as data.

**Sections alternate** dark → light → dark so the page has rhythm. Motion is
limited to fade-and-rise plus an elevation line that draws itself once.

## Graphic motifs

- `ui/ElevationProfile.jsx` — self-drawing elevation line. Pass `points` to plot
  real course data; the default path is explicitly decorative.
- `ui/ContourTexture.jsx` — deterministic topographic rings for dark surfaces.
- `ui/CheckpointTable.jsx` — splits table with a route line and node markers.
- `ui/StatTriplet.jsx` — the `171 km / 10,000 m D+ / 46:30` block.
- `ui/PhoneFrame.jsx` + `ui/screens/` — real iPhone frames, app screens in CSS/SVG.

## ⚠ Content that still needs real data

Everything below renders a visible placeholder rather than a made-up value.

1. **`src/data/races.js`** — every per-checkpoint distance, elevation and cutoff
   is `null`. Only the Ultra-Trail du Mont-Blanc headline triplet is filled in,
   because it was supplied. Checkpoint *names and order* are correct; the numbers
   must come from official race documentation.
2. **Registration alert dates** — `REGISTRATION_ALERTS` in the same file.
3. **`src/components/Founders.jsx`** — both names, race histories and personal
   lines are bracketed placeholders.
4. **TestFlight URL** — `FinalCta.jsx` points at `#testflight`.
5. **Footer destinations** — privacy and contact are `#` anchors.

## Standing constraints honoured

- No third-party or sponsor logos anywhere, including in the app mockups.
- No photographs of people; the founder portrait slot is a contour tile.
- Race names are full and official, never shortened.
- No invented stats, user counts, testimonials or press mentions.
- WCAG AA throughout. The primary button is ink-on-ember (5.63:1) — white on
  ember measured 3.36:1 and failed.

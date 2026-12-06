# buffy.gallery

A tiny, unofficial museum for **Buffy** — the sage-green capsule mascot of
[Freebuff](https://freebuff.com), the ad-funded coding agent. Ten clay
sculptures, three rooms, one very small hero.

> Fan-made tribute. Buffy and Freebuff belong to their creators.

## What's in here

```
index.html          single-page gallery
styles.css          paper-and-sage museum theme
app.js              collection data, filtering, lightbox, downloads
assets/mascot.svg   hand-drawn SVG Buffy (logo + favicon)
assets/fonts/       self-hosted Bricolage Grotesque, DM Sans, Space Mono, Caveat
assets/img/gallery/ 10 exhibits, 4:5 crops at 480px and 800px
```

No build step, no dependencies, no tracking. Open `index.html` or serve the
folder with anything, e.g. `python3 -m http.server`.

## Features

- **Three rooms** — Silly Buffy, Soft Buffy, Grind Buffy — with live filtering
  and `1`–`4` keyboard shortcuts.
- **Museum placards** — hover a work to read a one-line note; click to open
  the lightbox with a full description and specs.
- **Lightbox** — arrow-key / swipe navigation, focus trap, `Esc` to close,
  per-piece download link.
- **Download all** — saves the whole show to the visitor's downloads folder.
- **Responsive** from 320px up; honours `prefers-reduced-motion`.

## Adding a work

Drop `<slug>-480.jpg` and `<slug>-800.jpg` (4:5, 480×600 and 800×1000) into
`assets/img/gallery/`, then append an entry to `WORKS` in `app.js`:

```js
{ slug: "my-piece", title: "My Piece", room: "silly", year: "2026", desc: "…" }
```

Update the chip/room counts in `index.html` to match.

## Credits

- Artwork: soft-3D clay renders made for this gallery.
- Type: Bricolage Grotesque (Atelier Triay), DM Sans (Colophon), Space Mono
  (Colophon), Caveat (Impallari) — all SIL OFL, self-hosted via Fontsource.
- Buffy: Freebuff.

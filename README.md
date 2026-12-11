# Sonal Dham — Madhada Bij

A React + Vite cinematic devotional experience. It intentionally uses **authentic-photo placeholders** until you add real, permission-cleared photographs.

## Run locally

```bash
npm install
npm run dev
```

## Add authentic photos

Place your own authorized images at these exact paths:

- `public/images/sonal-dham/01-madhada-landscape.jpg`
- `public/images/sonal-dham/02-temple-exterior.jpg`
- `public/images/sonal-maa/01-original-sonal-maa-photo.jpg`
- `public/images/devotees/01-authentic-devotees.jpg`
- `public/images/sonal-bij/01-real-sonal-bij-celebration.jpg`

If an image is missing, the website displays a clearly marked placeholder instead of inventing a temple, Sonal Maa image, or devotees.

## Customize event date

In `src/App.jsx`, replace `[CONFIRMED SONAL BIJ DATE]` when the date is confirmed.

## Build

```bash
npm run build
```

## Notes

- The experience starts after the visitor presses “Begin the journey”.
- Sound is not autoplayed. Connect only licensed/authorized devotional audio if desired.
- The timeline is designed as a short cinematic sequence. Adjust scene duration in `src/App.jsx` if you want a longer presentation.

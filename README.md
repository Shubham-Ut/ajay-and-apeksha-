# Ajay Utekar & Apeksha More — Wedding Invitation

A digital wedding invitation built with **React**, **Vite**, **GSAP + ScrollTrigger**, and **Lucide React**.

## Features

- **Opening Invitation Card**: Deep burgundy & antique gold cover card with floral corner ornaments and smooth reveal transition.
- **Save the Date Hero**: Sculpted antique-gold baroque frame with floral bouquets framing the couple portrait.
- **Ceremony Info**: Parents' formal invitation (`Santosh & Anita Utekar` and `Laxman & Savita More`) and couple roles.
- **Photo Gallery**: Interactive 3D coverflow carousel with touch swipe, dot navigation, auto-advance, and full-screen lightbox.
- **Wedding Info, Live Countdown & Calendar**: Real-time countdown to **December 28, 2026 at 12:45 PM**, a custom December 2026 calendar highlighting the 28th with a golden heart, and one-click `.ics` **Add to Calendar** download.
- **Wedding Venue**: Embedded interactive Google Map for **Ashmita Banquet Hall, Kalyan East** with **Open in Maps** and **Get directions** links.
- **Background Wedding Music**: Plays after clicking **Open** (supports dropping your own `.mp3` at `public/audio/wedding-music.mp3`, and gracefully falls back to a built-in Indian Raag Bhupali bansuri & tanpura synthesizer if no audio file is supplied).

## Customization

Edit `src/data/weddingData.js` to update names, parents, dates, times, gallery captions, venue address, or map URLs.

To use a custom audio track, place your `.mp3` file at:
```
public/audio/wedding-music.mp3
```

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deploy to Vercel or Netlify

### Vercel
1. Push this project to GitHub/GitLab/Bitbucket, or install Vercel CLI (`npm i -g vercel`).
2. Run `vercel` (or import the repo in the Vercel dashboard).
3. Framework preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`.

### Netlify
1. Import your repository in Netlify (or drag-and-drop the `dist` folder after `npm run build`).
2. Build Command: `npm run build`, Publish Directory: `dist`.

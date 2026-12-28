# Mameru · Raj weds Hardi

The Mameru (Mosaalu) invitation for Raj from his Mosal. It is a five-scene reel, built for phones, after the reference video's design:

1. Lord Ganesha on a lotus mandala over the palace, with the Sanskrit prayer.
2. "Chauhan Family — Hearty Welcomes You (મોસાળું આમંત્રણ)" in a drawn rose wreath.
3. "We solicit your gracious presence… on the auspicious occasion of the Mosaalu of our Bhanej, Raj".
4. The Mameru ceremony (date, time and venue) on a lit stage, with the mama and mami beside the gift basket.
5. "Awaiting Your Presence — With Best Compliments" and the hosts' names.

Scenes snap one at a time and build themselves when they come into view. After the opening tap (which starts the music) the reel advances on its own at the reference's pace, until the guest touches the screen. All artwork is our own: the painted palace, Ganesha and chhatri garden, plus hand-drawn SVG. Nothing is taken from the reference template.

| | |
|---|---|
| Live | https://rajwedshardimameru.vercel.app (Vercel project `rajwedshardimameru`) |
| Repo | https://github.com/Pruthvi-Parmar/mosadu |

## Run locally

You need Node 22 or later.

```bash
npm ci
npm run dev -- -p 3002 -H 0.0.0.0
```

## Fill in the details

See `docs/content-todo.md`. All the words live in `app/content.ts`.

## Music

Put the track at `public/audio/song.mp3`. It is git-ignored, so it stays out of the public repo, but the Vercel CLI still uploads it. The first tap on the cover starts it.

## Checks and deploy

```bash
npm run lint && npm run check && npm run build && npm run verify
npm test                                          # Playwright: Chromium (7 sizes) + WebKit iPhone 13
npx vercel@latest deploy --prod                   # folder is linked to rajwedshardimameru
```

Commit and push before deploying. Vercel blocks CLI deploys whose commit isn't on GitHub yet.

`public/art` is built from the paintings in `public/*.webp` by `npm run art`. The link-preview card `public/og.jpg` is built by `npm run og`.

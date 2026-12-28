# Mameru · Raj weds Hardi

The Mameru (Mosalu) invitation from the groom's maternal family. It shares the cinematic design of the Raj weds Hardi wedding site: a sealed scroll that unrolls into the living temple scene, the invocation arch, the Mosal, a countdown, the temple gate opening onto a letter, ceremony cards and a closing note. It is re-themed in emerald, gold and kumkum red, and built for phones.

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

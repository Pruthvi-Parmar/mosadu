# Reference analysis

The source is `snapgram.io_401350768206.mp4`: 51.43 s, 1080×1920, 30 fps. It shows a phone held outdoors, playing an animated invitation template. Only the content on the phone screen is recreated. The template's branding and floating buttons, the browser chrome, the hand and the street footage after 44 s are left out.

The frames were cropped from the phone screen with ffmpeg. They are kept out of git, in `qa/`.

## Scene map

| Time | Reference | This site |
|---|---|---|
| 0–0.7 s | Burgundy cover: "Shree Ganeshay Namah", names, parchment scroll with red threads, gold seal and two tassels, the date, "Tap anywhere to unroll" | `Opening` cover, built in SVG and CSS |
| 0.7–1.0 s | Text fades out (about 100 ms), threads vanish, tassels drop and fade, seal glows then fades | GSAP 0–0.36 s |
| 1.0–1.3 s | The scroll barrel squashes to a thin rod and holds, then doubles into two rods | 0.36–0.94 s |
| 1.4–2.2 s | Rods part from the centre with an ease-in-out mask over about 770 ms; the toran and bells ride on the top rod | 0.94–1.9 s, with the clip driven by a numeric proxy |
| 2.2–4 s | Hero: bells and garlands, names, mountains, temple, the couple on the path | `Hero`, in two layers: toran and scene |
| 4–8 s | Cusped gold arch: Ganesha emblem, shloka, the parents, the invitation, the names | `Invocation` |
| 8–11 s | Chhatris, a peacock garden, then the elders' blessings | `Blessings` |
| 11–13.5 s | Four arched counters ("Counting the days"), then "Good to know" in three columns | `Countdown` (When / Where / Tithi) |
| 13.5–18 s | Gold gateway; doors embossed with the names swing inward; glowing stairs; a scalloped letter grows, then scrolls away | `Gateway`, a pinned and scrubbed ScrollTrigger timeline |
| 18–30 s | "Wedding Celebrations": scalloped paintings, gold crest, burgundy panels with carved gold frames | `Celebrations`, 5 ceremonies from the PDF |
| 30–35 s | Photo gallery | **Replaced** by `Welcome`, an animated namaste couple in a jharokha (no photos are available yet) |
| 35–39 s | Arched RSVP form | `Rsvp`, which hands off to WhatsApp |
| 39–41 s | Gold medallion and hashtag | `Monogram` |
| 41–44 s | Thank-you note, names, share buttons, elephants by the lotus pond | `Closing` |

## Measured motion details

- **The tap.** The text fades within about 3 frames. The tassels drop about 40 px while fading, over about 300 ms.
- **The thin rod.** It appears around frame 30–32 and holds for about 230 ms before splitting.
- **The unroll.** It runs for about 23 frames, slow at both ends. The painting stays still while the mask opens.
- **The doors.** They rotate inward about their outer hinges, the inner edges shrinking with perspective. The sanctum brightens, then the letter scales up from about 30%.

## Typography

| Role | Typeface | Where it is used |
|---|---|---|
| Display | Gilda Display | Names and headings |
| Script | Pinyon Script | "weds", the dates, "with love…" |
| Text | Outfit | Body text and tracked small caps (the single-storey "g" matches) |
| Accents | Cormorant Garamond Italic | The cover date and the shloka |

## Palette (estimated from the photographed screen)

| Colour | Value |
|---|---|
| Burgundy | #4a1420 |
| Wine | #6e1f2c |
| Terracotta | #b0503a |
| Gold | #c9984d / #f1c374 |
| Ivory | #fbf1e7 |
| Peach sky | #fdaf81 |

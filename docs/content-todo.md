# To fill in

Everything lives in `app/content.ts`. Change it, then rebuild and deploy.

| What | Where in `app/content.ts` | Now |
|---|---|---|
| Mama's name | `mosal.mama` (and `mosal.pair`) | Pre-filled from the wedding patrika's "Mosalu Shobhavshe": Shri Digvijaysinh Prabhatsinh Chauhan |
| Mami's name | `mosal.mami` (and `mosal.pair`) | Pre-filled: Smt. Falguniben Digvijaysinh Chauhan |
| Mosal family line and place | `mosal.family`, `mosal.place` | "and the entire Chauhan family", Chapaldhara |
| Mameru date | `mameru.date` | Empty, shown as "To be announced" |
| Mameru time | `mameru.time` | Empty |
| Mameru tithi | `mameru.tithi` | Empty (row hidden) |
| Mameru venue | `mameru.venue` (`{ lines: [...], map: "search text" }`) | Empty, shown as "To be announced" |
| Song | `public/audio/song.mp3` | Not added yet; the music button appears once it is |
| RSVP (optional) | `RSVP_NUMBER` env var on Vercel | Off |

When the Mameru date is known, the cover shows it instead of the wedding date, and the "Good to know" and ceremony card fill in automatically.

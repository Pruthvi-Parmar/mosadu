# To fill in

Everything lives in `app/content.ts`. Change it, then rebuild and deploy.

| What | Where in `app/content.ts` | Now |
|---|---|---|
| Hosts | `hosts.groups` (scene 5) | Done: Dadaji & Dadiji (Prabhatsinh & Gulabben), Mama & Mami (Digvijaysinh & Falguniben), maternal cousin Rishi |
| Family name in the wreath | `hosts.family` (scene 2) | "Chauhan" / "Family" |
| Relation | `bhanej.relation` (scene 3) | "of our Bhanej" — change to "Grandson" if the nana-nani are the hosts |
| Mameru date | `mameru.month`, `mameru.day`, `mameru.year` (scene 4) | Done: 27 February 2027 |
| Day and time | `mameru.dayTime` | Done: Saturday, 1:00 PM Onwards |
| Venue | `mameru.venue`, `mameru.address`, `mameru.map` | Done: Our Residence (mama's home), Dholikuva; approximate map pin |
| Song | `public/audio/song.mp3` | Done: Jashn-e-Bahaara flute instrumental, cut with `npm run audio -- <file>` to start at the flute (6.6 s). Git-ignored; deployed by the Vercel CLI |

Only Raj is named. The bride and her family are deliberately left out of this invitation.

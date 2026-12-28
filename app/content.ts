// Single source of truth for every word on the Mameru invitation.
//
// TO FILL IN (see docs/content-todo.md):
//   • mosal — mama & mami. Pre-filled from "Mosalu Shobhavshe" on the wedding
//     patrika; replace with the names the family confirms.
//   • mameru — date, time and venue of the Mameru ceremony (not printed on
//     the patrika). Empty values show "To be announced".
//   • the song — drop it at public/audio/song.mp3 (the player appears then).

export const couple = {
  groom: "Raj",
  bride: "Hardi",
  hashtag: "#RajWedsHardi",
};

/** The Mosal — the groom's maternal family, who bring the Mameru. */
export const mosal = {
  mama: "Shri Digvijaysinh Prabhatsinh Chauhan",
  mami: "Smt. Falguniben Digvijaysinh Chauhan",
  pair: "Shri Digvijaysinh & Smt. Falguniben Chauhan",
  family: "and the entire Chauhan family",
  place: "Chapaldhara, Ta. Vansda, Dist. Navsari",
};

/** The Mameru ceremony itself. Leave a field empty until it is confirmed. */
export const mameru = {
  date: "", // e.g. "Saturday, 27 February 2027"
  time: "", // e.g. "11:00 AM"
  tithi: "", // e.g. "Maha Vad Satam"
  venue: null as null | { lines: string[]; map: string },
};

export const TBA = "To be announced";

export const wedding = {
  dateLong: "Sunday, 28 February 2027",
  dateShort: "28 · 02 · 2027",
  tithi: "Maha Vad Atham, Vikram Samvat 2083",
  // Countdown target: the start of the wedding day in India.
  countdownTo: "2027-02-28T00:00:00+05:30",
};

export const venue = {
  name: "Chandrakishor Bhavan",
  line: "Rajput Samaj, Chapaldhara",
  area: "Ta. Vansda, Dist. Navsari, Gujarat",
  mapQuery: "Chandrakishor Bhavan Rajput Samaj Chapaldhara Vansda Navsari Gujarat",
};

export const mapUrl = (q: string) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);

export const cover = {
  kicker: "Mameru Invitation",
  dateLine: mameru.date ? `Mameru · ${mameru.date}` : `Shubh Vivah · ${wedding.dateLong}`,
};

export const hero = {
  kicker: "the Mameru of",
};

export const invocation = {
  salutation: "॥ श्री गणेशाय नमः ॥",
  shloka: ["वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।", "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥"],
  shlokaMeaning:
    "O Lord of the curved trunk and mighty form, radiant as a million suns — remove every obstacle from all our endeavours, always.",
  hosts: mosal.pair,
  request:
    "With the blessings of Lord Ganesha and the boundless grace of Jalaram Bapa, joyfully invite you to the Mameru of their beloved bhanej",
  groomParents: "S/o Shri Hemantsinh Dipsinh Chauhan & Smt. Ritaben Hemantsinh Chauhan",
  joiner: "on his wedding with",
  brideParents: "D/o Shri Ashoksinh Ramsinh Parmar & Smt. Sheetalben Ashoksinh Parmar",
  brideHome: "Ranveri Khurd, Ta. Chikhli, Dist. Navsari",
};

/** "The Mosal" section (replaces the wedding site's elders' blessings). */
export const blessings = {
  kicker: "With love from the Mosal",
  intro: "Mama & Mami",
  note: "In our tradition the Mosal — the mother's family — arrives with garments, ornaments and blessings for the bride, the groom and their family. The Mameru is that offering of love.",
  groups: [
    { title: "Mama", gloss: "Maternal uncle", names: [mosal.mama] },
    { title: "Mami", gloss: "Maternal aunt", names: [mosal.mami] },
    { title: "Mosal", gloss: "The mother's family", names: [mosal.family, mosal.place] },
  ],
};

export const goodToKnow = [
  { icon: "calendar", title: "Mameru", lines: [mameru.date || TBA, mameru.time].filter(Boolean) },
  {
    icon: "pin",
    title: "Where",
    lines: mameru.venue ? mameru.venue.lines : [TBA],
    map: mameru.venue?.map,
  },
  { icon: "moon", title: "Wedding", lines: [wedding.dateLong, `${venue.name}, Chapaldhara`], map: venue.mapQuery },
] as const;

export const letter = {
  eyebrow: "Snehi Swajan",
  title: "The Mameru",
  paragraphs: [
    "By the infinite grace of Jalaram Bapa, the wedding of our beloved bhanej Chi. Raj — son of our dear sister Smt. Ritaben and Shri Hemantsinh Dipsinh Chauhan — with Chi. Hardi, daughter of Smt. Sheetalben & Shri Ashoksinh Ramsinh Parmar, will be celebrated on Sunday, 28 February 2027.",
    "As his Mosal, we will joyfully bring the Mameru — garments, ornaments and blessings for the couple and the family. We warmly invite you to join us and make this offering of love complete.",
  ],
  signedLabel: "With love, the Mosal",
  signed: [mosal.mama, mosal.mami],
  alsoSigned: `${mosal.family}, Chapaldhara`,
};

export type Ceremony = {
  id: string;
  name: string;
  subtitle?: string;
  date: string;
  tithi: string;
  time: string;
  place?: { label: string; lines: string[]; map: string };
  to?: { label: string; lines: string[]; map: string };
  about: string;
  names: string;
  art: string; // image path, or "mameru" for the drawn gift scene
  artAlt: string;
};

export const celebrationsIntro = {
  eyebrow: "the auspicious days",
  title: "Celebrations",
  subtitle: "The Mameru, and the wedding it blesses",
};

export const ceremonies: Ceremony[] = [
  {
    id: "mameru",
    name: "Mameru",
    subtitle: "with love from the Mosal",
    date: mameru.date || "Date to be announced",
    tithi: mameru.tithi,
    time: mameru.time || TBA,
    place: mameru.venue ? { label: "Venue", lines: mameru.venue.lines, map: mameru.venue.map } : undefined,
    about:
      "The Mosal arrives with music and baskets of gifts — garments, ornaments and sweets — to bless the groom, the bride and their family.",
    names: "",
    art: "mameru",
    artAlt: "Baskets of Mameru gifts — folded saris, a coconut in red cloth, a kalash and bangles",
  },
  {
    id: "shubh-vivah",
    name: "Shubh Vivah",
    subtitle: "the wedding",
    date: wedding.dateLong,
    tithi: "Maha Vad Atham",
    time: "Jaan departs 5:30 PM",
    to: { label: "Venue", lines: [venue.name, `${venue.line}, Vansda`], map: venue.mapQuery },
    about: "The groom’s procession sets out for the wedding venue, where Raj and Hardi will be united in Shubh Vivah.",
    names: "",
    art: "/art/4.webp",
    artAlt: "The bride and groom at the sacred fire beneath the mandap",
  },
];

export const welcome = {
  eyebrow: "with folded hands",
  title: "Swagatam",
  label: "A warm welcome from the Mosal",
  couplet: [
    "Your presence is the dearest gift",
    "we could bring to this celebration.",
    "Come, bless our bhanej and his bride",
    "as the Mosal brings the Mameru.",
  ],
  names: "",
};

export const rsvp = {
  // No RSVP until a number is approved for this invitation (set RSVP_NUMBER).
  defaultNumber: "",
  options: ["Joyfully attending", "Might attend", "Regretfully declining"] as const,
};

export const closing = {
  apology: "If we could not invite you in person, kindly accept this as our heartfelt invitation and do grace the Mameru.",
  shareTitle: "Mameru · Raj weds Hardi",
  shareLine: "With love from the Mosal — you are invited 🙏",
};

export const nav = [
  ["home", "Home"],
  ["invitation", "Invitation"],
  ["blessings", "The Mosal"],
  ["countdown", "Countdown"],
  ["celebrations", "Celebrations"],
  ["swagatam", "Swagatam"],
  ["share", "Share"],
] as const;

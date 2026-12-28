// Every word on the Mameru (Mosaalu) invitation, scene by scene.
//
// TO FILL IN (docs/content-todo.md):
//   • hosts — mama & mami. Pre-filled from "Mosalu Shobhavshe" on the wedding
//     patrika; replace with the names the family confirms.
//   • mameru — date, day, time and venue. Empty values show "To be announced".
//   • the song — public/audio/song.mp3 (the music button appears then).

/** The groom whose Mameru this is. Only Raj is named on this invitation. */
export const bhanej = {
  name: "Raj",
  relation: "Bhanej", // "of our Bhanej" (sister's son)
  parents: ["S/o Mrs Ritaben &", "Hemantsinh Chauhan"],
};

/** The Mosal — the hosts, listed under "With Best Compliments" (scene 5). */
export const hosts = {
  family: ["Chauhan", "Family"],
  groups: [
    // Dadaji & Dadiji
    ["Shri. Prabhatsinh Mohansinh Chauhan", "Smt. Gulabben Prabhatsinh Chauhan"],
    // Mama & Mami
    ["Shri. Digvijaysinh Prabhatsinh Chauhan", "Smt. Falguniben Digvijaysinh Chauhan"],
    // Maternal cousin
    ["Rishi Digvijaysinh Chauhan"],
  ],
};

/** The Mameru ceremony. Leave a value empty until it is confirmed. */
export const mameru = {
  month: "February",
  day: "27",
  year: "2027",
  dayTime: "Saturday, 1:00 PM Onwards",
  venue: "Our Residence", // the mama's home
  address: ["Dholikuva, Ta. Chikhli, Dist. Navsari"] as string[],
  map: "https://maps.app.goo.gl/gLV7GiRNRJ6R3UZX7", // approximate pin from the family
};

export const TBA = "To be announced";

export const scenes = {
  prayer: {
    salutation: "॥ श्री गणेशाय नमः ॥",
    shloka: ["वक्रतुण्ड महाकाय सूर्यकोटि समप्रभः ।", "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥"],
    mantra: "ॐ गं गणपतये नमः ॥ ",
  },
  welcome: {
    line: "Hearty Welcomes You",
    gujarati: "(મોસાળું આમંત્રણ)",
  },
  solicit: {
    lines: ["We Solicit Your Gracious Presence", "and Blessings with Family and Friends", "on the auspicious occasion of the"],
    occasion: "Mosaalu",
    of: `of our ${bhanej.relation}`,
  },
  ceremony: {
    title: "Mameru Ceremony",
    gujarati: "(મોસાળું આમંત્રણ)",
    venueLabel: "Venue:",
  },
  closing: {
    title: "Awaiting Your Presence",
    compliments: "With Best Compliments",
  },
};

export const meta = {
  title: "Mameru · Raj",
  description: `The ${hosts.family[0]} family warmly invites you to the Mameru (Mosaalu) of our ${bhanej.relation} ${bhanej.name} — ${mameru.dayTime.split(",")[0]}, ${mameru.day} ${mameru.month} ${mameru.year}, ${mameru.dayTime.split(", ")[1].replace(" Onwards", "")}, Dholikuva.`,
};

import { existsSync } from "node:fs";
import path from "node:path";
import { rsvp } from "./content";
import { Invitation } from "./components/invitation";

export default function Page() {
  const hasMusic = existsSync(path.join(process.cwd(), "public/audio/song.mp3"));
  const phone = (process.env.RSVP_NUMBER ?? rsvp.defaultNumber).replace(/\D/g, "");
  return <Invitation music={hasMusic ? "/audio/song.mp3?v=1" : null} rsvpPhone={phone} />;
}

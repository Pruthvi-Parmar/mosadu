import { existsSync } from "node:fs";
import path from "node:path";
import { Reel } from "./components/reel";

export default function Page() {
  const hasMusic = existsSync(path.join(process.cwd(), "public/audio/song.mp3"));
  return <Reel music={hasMusic ? "/audio/song.mp3?v=1" : null} />;
}

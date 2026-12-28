"use client";
// One persistent <audio> for the whole invitation. play() is called
// synchronously inside the cover tap, which satisfies the user-gesture rule
// on iOS Safari, Android Chrome and the WhatsApp in-app browser.
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Icon } from "./ornaments";

type Music = { available: boolean; playing: boolean; start: () => void; toggle: () => void };
const Ctx = createContext<Music>({ available: false, playing: false, start() {}, toggle() {} });
export const useMusic = () => useContext(Ctx);

export function MusicProvider({ src, children }: { src: string | null; children: React.ReactNode }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const wanted = useRef(false); // what the guest asked for (survives interruptions)
  const available = Boolean(src) && !failed;

  const play = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    const p = a.play();
    if (p) p.catch(() => setPlaying(false));
  }, []);

  const start = useCallback(() => {
    wanted.current = true;
    play();
  }, [play]);

  const toggle = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      wanted.current = true;
      play();
    } else {
      wanted.current = false;
      a.pause();
    }
  }, [play]);

  // Pause when the tab/app is hidden; resume on return if the guest wanted music.
  useEffect(() => {
    const onVis = () => {
      const a = audio.current;
      if (!a) return;
      if (document.hidden) a.pause();
      else if (wanted.current) play();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [play]);

  return (
    <Ctx.Provider value={{ available, playing, start, toggle }}>
      {children}
      {src && (
        <audio
          ref={audio}
          src={src}
          preload="auto"
          loop
          playsInline
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        />
      )}
    </Ctx.Provider>
  );
}

export function MusicToggle() {
  const { available, playing, toggle } = useMusic();
  if (!available) return null;
  return (
    <button
      type="button"
      className={"music-toggle" + (playing ? " is-playing" : "")}
      onClick={toggle}
      aria-label={playing ? "Pause music" : "Play music"}
      aria-pressed={playing}
    >
      {playing ? <Icon.speaker /> : <Icon.muted />}
      <span className="music-bars" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}

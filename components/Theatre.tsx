"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { radioStatic, SOUND_KEY } from "@/lib/audio";
import type { TheatreChannel } from "@/lib/content";

const THEME_KEY = "vw-theme";
const SLIDE_MS = 7000;

export default function Theatre({
  channels, start, booking, onClose,
}: { channels: TheatreChannel[]; start: string; booking: string; onClose: () => void }) {
  const [ci, setCi] = useState(Math.max(0, channels.findIndex((c) => c.slug === start)));
  const [si, setSi] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [night, setNight] = useState(() => localStorage.getItem(THEME_KEY) !== "day"); // client only, so storage is safe here
  const [sound, setSound] = useState(() => localStorage.getItem(SOUND_KEY) !== "off");
  const [card, setCard] = useState(false);
  const [glovebox, setGlovebox] = useState(false);
  const [staticOn, setStaticOn] = useState(false);
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);

  const ch = channels[ci];
  const slide = ch.projects[si];
  const last = ch.projects.length - 1;

  useEffect(() => {
    root.current?.focus();
  }, []);

  const goSlide = (d: number) => { setCard(false); setSi((i) => (i + d + ch.projects.length) % ch.projects.length); };
  const goChannel = (i: number) => {
    if (i === ci) return;
    if (sound) radioStatic();
    setStaticOn(true); setTimeout(() => setStaticOn(false), 500);
    setCard(false); setGlovebox(false); setCi(i); setSi(0);
    history.replaceState(null, "", `/channels/${channels[i].slug}`); // keeps the address shareable
  };
  const toggleNight = () => { localStorage.setItem(THEME_KEY, night ? "day" : "night"); setNight(!night); };
  const toggleSound = () => { localStorage.setItem(SOUND_KEY, sound ? "off" : "on"); setSound(!sound); };

  // Auto advance every few seconds. Stops on hover, open card, pause, hidden tab or reduced motion.
  useEffect(() => {
    if (paused || hover || card || glovebox || ch.projects.length < 2) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => { if (!document.hidden) setSi((i) => (i + 1) % ch.projects.length); }, SLIDE_MS);
    return () => clearInterval(t);
  }, [paused, hover, card, glovebox, ch]);

  const onKey = (e: React.KeyboardEvent) => {
    const onControl = (e.target as HTMLElement).closest("button, a");
    if (e.key === "Escape") { if (card) setCard(false); else if (glovebox) setGlovebox(false); else onClose(); }
    else if (e.key === "ArrowRight") goSlide(1);
    else if (e.key === "ArrowLeft") goSlide(-1);
    else if (e.key === "ArrowDown") goChannel((ci + 1) % channels.length);
    else if (e.key === "ArrowUp") goChannel((ci - 1 + channels.length) % channels.length);
    else if (e.key === " " && !onControl) { e.preventDefault(); setPaused((p) => !p); }
  };

  return (
    <div ref={root} tabIndex={-1} className="theatre" data-theme={night ? "night" : "day"} data-static={staticOn}
      role="dialog" aria-modal="true" aria-label={`Vini’s World, ${ch.name} channel`} onKeyDown={onKey}>
      {/* Placeholder scene. The approved photographic plates replace .sky and .lot. */}
      <div className="sky" /><div className="lot" />

      <section className="screen" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)} onBlur={() => setHover(false)} aria-live="polite">
        {slide ? (
          <button className="slide" onClick={() => setCard(true)} aria-label={`Open details for ${slide.title}`}>
            <span className="label">{ch.name} · {si + 1} of {ch.projects.length}</span>
            <h2>{slide.title}</h2>
            <p>{slide.line}</p>
          </button>
        ) : (
          <div className="slide"><span className="label">{ch.name}</span><h2>{ch.tagline}</h2></div>
        )}
        {card && slide && (
          <div className="card-pop" role="group" aria-label={slide.title}>
            <h3>{slide.title}</h3>
            <p>{slide.line}</p>
            {slide.result && <p className="proof">{slide.result}</p>}
            <div className="row">
              {slide.link && <a href={slide.link}>See it</a>}
              <button onClick={() => setCard(false)}>Close</button>
            </div>
          </div>
        )}
        {glovebox && (
          <div className="card-pop" role="group" aria-label="Glovebox, the full service list">
            <h3>Glovebox</h3>
            <ul>{channels.map((c) => <li key={c.slug}><strong>{c.name}:</strong> {c.plays}</li>)}</ul>
            <div className="row">
              <a href={booking}>Book a free 30 minute call</a>
              <button onClick={() => setGlovebox(false)}>Close</button>
            </div>
          </div>
        )}
      </section>

      <div className="dash">
        <div className="radio" role="group" aria-label="Channels">
          {channels.map((c, i) => (
            <button key={c.slug} aria-pressed={i === ci} onClick={() => goChannel(i)}>{c.name}</button>
          ))}
        </div>
        <div className="controls">
          <button onClick={() => goSlide(-1)} aria-label="Previous slide">‹</button>
          <button onClick={() => setPaused((p) => !p)} aria-pressed={paused}>{paused ? "Play" : "Pause"}</button>
          <button onClick={() => (si === last && ci === channels.length - 1 ? router.push("/credits") : goSlide(1))} aria-label="Next slide">›</button>
          <button onClick={toggleNight} aria-pressed={!night} aria-label="Switch between night and day">{night ? "☾ Night" : "☀ Day"}</button>
          <button onClick={toggleSound} aria-pressed={sound}>{sound ? "Sound on" : "Sound off"}</button>
          <button onClick={() => { setCard(false); setGlovebox(true); }}>Glovebox</button>
          <Link href="/credits" className="end">End the show</Link>
          <button onClick={onClose}>Leave the lot</button>
        </div>
      </div>
    </div>
  );
}

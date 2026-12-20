"use client";
import Link from "next/link";
import { useState } from "react";

// Short paper rustle made with WebAudio, so no sound file is needed yet.
function rustle() {
  try {
    const ctx = new AudioContext();
    const len = ctx.sampleRate * 0.25;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2 * 0.3;
    const src = ctx.createBufferSource();
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass"; hp.frequency.value = 2500;
    src.buffer = buf; src.connect(hp).connect(ctx.destination); src.start();
  } catch { /* audio blocked is fine, the ticket still slides */ }
}

export function TicketButton() {
  const [taken, setTaken] = useState(false);
  return (
    <>
      {!taken && (
        <button className="btn" onClick={() => { rustle(); setTaken(true); }}>Take a ticket</button>
      )}
      {taken && (
        <div className="ticket" role="status">
          <span className="label" style={{ color: "#6b4f1f" }}>Admit one</span>
          <p style={{ margin: ".3rem 0" }}>Vini’s World, tonight’s showing.</p>
          {/* The car scene arrives in a later stage; until then this opens the first channel as plain HTML. */}
          <Link href="/channels/words">Enter the lot</Link>
        </div>
      )}
    </>
  );
}

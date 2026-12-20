"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import type { TheatreChannel } from "@/lib/content";

// The scene code loads only here, after the page, so the box office and the HTML stay light and crawlable.
const Theatre = dynamic(() => import("./Theatre"), { ssr: false });

export function TheatreLoader({ channels, start, booking }: { channels: TheatreChannel[]; start: string; booking: string }) {
  const [open, setOpen] = useState(true); // opening a channel link drops the visitor into the car
  return (
    <>
      <button className="btn" onClick={() => setOpen(true)} style={{ marginTop: "1rem" }}>Watch in the car</button>
      {open && <Theatre channels={channels} start={start} booking={booking} onClose={() => setOpen(false)} />}
    </>
  );
}

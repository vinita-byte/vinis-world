"use client";
import Link from "next/link";
import { useState } from "react";
import { rustle, TICKET_KEY } from "@/lib/audio";

export function TicketButton() {
  const [taken, setTaken] = useState(false);
  return (
    <>
      {!taken && (
        <button className="btn" onClick={() => { rustle(); sessionStorage.setItem(TICKET_KEY, "1"); setTaken(true); }}>Take a ticket</button>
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

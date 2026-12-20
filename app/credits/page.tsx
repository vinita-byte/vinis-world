import type { Metadata } from "next";
import Link from "next/link";
import { credits, person, profileLinks } from "@/lib/content";
import { Footer } from "@/components/Footer";
import { Tbc } from "@/components/Tbc";

export const metadata: Metadata = {
  title: "Credits: who made Vini’s World | Vinita Mathreja",
  description: "Credits, tools, thanks and profile links for Vini’s World by Vinita Mathreja.",
  alternates: { canonical: "/credits" },
};

export default function Credits() {
  return (
    <>
      <main className="page">
        <Link href="/" className="label">Vini’s World</Link>
        <h1>Credits</h1>
        <h2>Made by</h2>
        <p>{person.name}</p>
        <h2>Tools</h2>
        {credits.tools ? <ul>{credits.tools.map((t) => <li key={t}>{t}</li>)}</ul> : <Tbc what="tools list" />}
        <h2>Thanks</h2>
        {credits.thanks ? <p>{credits.thanks}</p> : <Tbc what="thanks" />}
        <h2>Find me</h2>
        <ul>{profileLinks().map(([n, u]) => <li key={n}><a href={u} rel="me">{n}</a></li>)}</ul>
        <p><Link href="/site-map">Site map</Link></p>
        <div className="stub">
          <span className="label" style={{ color: "#6b4f1f" }}>Ticket stub</span>
          <h2 style={{ margin: ".3rem 0" }}>{credits.stub}</h2>
          <a href={person.booking}>Book a free 30 minute call</a>
        </div>
      </main>
      <Footer />
    </>
  );
}

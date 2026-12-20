import type { Metadata } from "next";
import Link from "next/link";
import { channels, visible } from "@/lib/content";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Site map: every page and project at Vini’s World",
  description: "A list of every page and project at Vini’s World, the portfolio of Vinita Mathreja.",
  alternates: { canonical: "/site-map" },
};

export default function SiteMap() {
  return (
    <>
      <main className="page">
        <Link href="/" className="label">Vini’s World</Link>
        <h1>Site map</h1>
        <ul>
          <li><Link href="/">Box office</Link></li>
          <li><Link href="/work">The work</Link></li>
          <li><Link href="/credits">Credits</Link></li>
        </ul>
        {channels.map((c) => (
          <section key={c.slug}>
            <h2><Link href={`/channels/${c.slug}`}>{c.name}</Link></h2>
            <ul>{visible(c).map((p) => <li key={p.slug}><Link href={`/channels/${c.slug}#${p.slug}`}>{p.title}</Link></li>)}</ul>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}

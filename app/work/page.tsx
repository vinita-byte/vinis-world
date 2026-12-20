import type { Metadata } from "next";
import Link from "next/link";
import { channels, person } from "@/lib/content";
import { Projects } from "@/components/Projects";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "The work: everything Vinita Mathreja has made, on one page | Vini’s World",
  description: "A plain, fast list of all the content, brand, video, build and workflow projects by Vinita Mathreja.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <>
      <main className="page">
        <Link href="/" className="label">Vini’s World</Link>
        <h1>The work</h1>
        <p>For anyone who wants the menu rather than the show. {person.name} makes AI assisted content, brands and websites.</p>
        {channels.map((c) => (
          <section key={c.slug}>
            <h2><Link href={`/channels/${c.slug}`}>{c.name}</Link></h2>
            <p>{c.plays}</p>
            <Projects channel={c} />
          </section>
        ))}
        <div className="stub">
          <span className="label" style={{ color: "#6b4f1f" }}>Free 30 minute call</span>
          <p><a href={person.booking}>Book a time</a></p>
        </div>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { channels, getChannel, person, theatreData, visible } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { Projects } from "@/components/Projects";
import { TheatreLoader } from "@/components/TheatreLoader";
import { Footer } from "@/components/Footer";

export const instant = false; // every slug is known at build time, so nothing streams
export const generateStaticParams = () => channels.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: PageProps<"/channels/[slug]">): Promise<Metadata> {
  const c = getChannel((await params).slug);
  if (!c) return {};
  return {
    title: c.seoTitle, description: c.seoDescription,
    alternates: { canonical: `/channels/${c.slug}` },
    openGraph: { title: c.seoTitle, description: c.seoDescription, url: `/channels/${c.slug}` },
  };
}

export default async function ChannelPage({ params }: PageProps<"/channels/[slug]">) {
  const c = getChannel((await params).slug);
  if (!c) notFound();
  const ld = {
    "@context": "https://schema.org", "@type": "CollectionPage", name: c.seoTitle, url: `${SITE_URL}/channels/${c.slug}`,
    author: { "@id": `${SITE_URL}/#person` },
    hasPart: visible(c).map((p) => ({ "@type": "CreativeWork", name: p.title, description: p.line, ...(p.link && { url: p.link }), creator: { "@type": "Person", name: person.name } })),
  };
  return (
    <>
      <main className="page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <Link href="/" className="label">Vini’s World</Link>
        <h1>{c.name}</h1>
        <p>{c.tagline}</p>
        <p><strong>What plays:</strong> {c.plays}</p>
        <TheatreLoader channels={theatreData()} start={c.slug} booking={person.booking} />
        <h2>Now showing</h2>
        <Projects channel={c} />
        <h2>Other channels</h2>
        <ul>{channels.filter((o) => o.slug !== c.slug).map((o) => <li key={o.slug}><Link href={`/channels/${o.slug}`}>{o.name}</Link></li>)}</ul>
      </main>
      <Footer />
    </>
  );
}

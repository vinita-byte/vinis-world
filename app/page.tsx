import Link from "next/link";
import { channels, person } from "@/lib/content";
import { TicketButton } from "@/components/TicketButton";
import { Footer } from "@/components/Footer";
import { Tbc } from "@/components/Tbc";

export default function BoxOffice() {
  return (
    <>
      <main className="booth">
        <div className="marquee">
          <span className="label">Box office · Now showing</span>
          <h1>Vini’s World</h1>
          <p>The portfolio of {person.name}, who makes AI assisted content, brands and websites.</p>
          {person.bio ? <p>{person.bio}</p> : <Tbc what="one line bio" />}
          <div className="actions">
            <TicketButton />
            <Link href="/work">Skip to the work</Link>
          </div>
          <ul className="board">
            {channels.map((c) => (
              <li key={c.slug}><Link href={`/channels/${c.slug}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}

import Link from "next/link";
import { person, profileLinks } from "@/lib/content";
import { Tbc } from "./Tbc";

export function Footer() {
  return (
    <footer className="foot">
      <Link href="/work">The work</Link>
      <Link href="/credits">Credits</Link>
      <Link href="/site-map">Site map</Link>
      {person.email ? <a href={`mailto:${person.email}`}>{person.email}</a> : <Tbc what="public contact email" />}
      {profileLinks().map(([n, u]) => <a key={n} href={u} rel="me">{n}</a>)}
      <small style={{ flexBasis: "100%", opacity: 0.7 }}>Copyright 2026 {person.name}. All rights reserved.</small>
    </footer>
  );
}

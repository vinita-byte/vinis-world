import { channels, person, profileLinks, shownResult, visible } from "./content";
import { SITE_URL } from "./site";

export function llms(full: boolean) {
  const lines = [
    "# Vini’s World",
    "",
    `> The portfolio of ${person.name}, who makes AI assisted content, brands and websites. A visitor takes a ticket, sits in a drive in and watches the work play on a giant screen, one channel at a time.`,
    "",
    `About: ${person.name}. ${person.bio ?? ""}`.trim(),
    `Book a free 30 minute call: ${person.booking}`,
    ...profileLinks().map(([n, u]) => `${n}: ${u}`),
    "",
    "## Channels",
    ...channels.map((c) => `- [${c.name}](${SITE_URL}/channels/${c.slug}): ${c.plays}`),
    "",
    "## Pages",
    `- [The work](${SITE_URL}/work): every project on one plain page`,
    `- [Credits](${SITE_URL}/credits)`,
    `- [Site map](${SITE_URL}/site-map)`,
  ];
  if (full) {
    for (const c of channels) {
      lines.push("", `## ${c.name}`, c.tagline, c.plays);
      for (const p of visible(c)) {
        lines.push("", `### ${p.title}`, p.line);
        const r = shownResult(p);
        if (r) lines.push(`Result: ${r}`);
        if (p.link) lines.push(`Link: ${p.link}`);
      }
    }
  }
  return lines.join("\n") + "\n";
}

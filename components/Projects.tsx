import { shownResult, visible, type Channel } from "@/lib/content";
import { Tbc } from "./Tbc";

export function Projects({ channel }: { channel: Channel }) {
  return (
    <>
      {visible(channel).map((p) => (
        <article key={p.slug} className="card" id={p.slug}>
          <h3>{p.title}</h3>
          <p>{p.line}</p>
          {shownResult(p) ? (
            <p className="proof">
              {shownResult(p)} {p.resultSource ? `Source: ${p.resultSource}.` : <Tbc what="source for this number" />}
            </p>
          ) : (
            <Tbc what="proof or result" />
          )}
          {p.link ? <a href={p.link}>See it</a> : <Tbc what="link" />}
        </article>
      ))}
    </>
  );
}

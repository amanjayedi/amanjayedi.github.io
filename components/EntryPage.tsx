import Link from "next/link";
import type { Entry, Block } from "@/content/types";

function Fig({ src, cap }: { src: string; cap?: string }) {
  return (
    <figure>
      <a href={src} target="_blank" rel="noopener"><img src={src} alt={cap ? cap.replace(/\.$/, "") : ""} loading="lazy" /></a>
      {cap && <figcaption>{cap}</figcaption>}
    </figure>
  );
}

export function Vid({ src, cap, sound }: { src: string; cap?: string; sound?: boolean }) {
  const poster = src.replace(/\.mp4$/, ".jpg");
  return (
    <figure>
      {sound ? (
        <video className="mv" src={src} poster={poster} controls preload="metadata" playsInline />
      ) : (
        <video className="mv" src={src} poster={poster} autoPlay muted loop playsInline controls preload="metadata" />
      )}
      {cap && <figcaption>{cap}</figcaption>}
    </figure>
  );
}

function B({ b }: { b: Block }) {
  if ("p" in b) return <p>{b.p}</p>;
  if ("h" in b) return <h2>{b.h}</h2>;
  if ("img" in b) return <Fig src={b.img} cap={b.cap} />;
  if ("pair" in b)
    return (
      <div className="pair">
        <Fig src={b.pair[0]} cap={b.caps?.[0]} />
        <Fig src={b.pair[1]} cap={b.caps?.[1]} />
      </div>
    );
  if ("vpair" in b)
    return (
      <div className="pair">
        <Vid src={b.vpair[0]} cap={b.caps[0]} />
        <Vid src={b.vpair[1]} cap={b.caps[1]} />
      </div>
    );
  if ("video" in b) {
    if (b.src) return <Vid src={b.src} cap={b.video} sound={b.sound} />;
    return (
      <figure>
        {b.youtube ? (
          <iframe className="yt" src={`https://www.youtube-nocookie.com/embed/${b.youtube}`} title={b.video} loading="lazy" allow="encrypted-media; picture-in-picture" allowFullScreen />
        ) : (
          <div className="vid">Video to come</div>
        )}
        <figcaption>{b.video}</figcaption>
      </figure>
    );
  }
  return null;
}

export default function EntryPage({ e, section, sectionHref, prev, next }: { e: Entry; section: string; sectionHref: string; prev?: Entry; next?: Entry }) {
  const base = sectionHref.replace(/\/$/, "");
  return (
    <>
      <div className="crumb"><Link href={sectionHref}>{section}</Link> / <b>{e.title}</b></div>
      <div className="entry">
        <article>
          <h1>{e.full ?? e.title}</h1>
          <p className="meta">{e.year}{e.meta ? `, ${e.meta}` : ""}</p>
          <p className="authors">{e.authors}</p>
          {e.blocks.map((b, i) => <B key={i} b={b} />)}
        </article>
        <aside className="info" aria-label="Project information">
          <h4>Year</h4>
          <ul><li>{e.year}{e.meta ? `, ${e.meta}` : ""}</li></ul>
          {e.info.map((g) => (
            <div key={g.label}>
              <h4>{g.label}</h4>
              <ul>
                {g.items.map((it, i) => (
                  <li key={i}>{typeof it === "string" ? it : <a href={it.href} {...(it.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{it.text}</a>}</li>
                ))}
              </ul>
            </div>
          ))}
          {e.papers && e.papers.length > 0 && (
            <div>
              <h4>Publications</h4>
              <ul>
                {e.papers.map((p) => (
                  <li key={p.title} className="paper">
                    {p.url ? <a href={p.url} target="_blank" rel="noopener">{p.title}</a> : p.title}
                    <span>{p.venue}{p.year ? `, ${p.year}` : ""}{p.note ? `. ${p.note}` : ""}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
      <div className="rule" />
      <div className="pager">
        {prev ? <Link href={`${base}/${prev.slug}/`}>Previous<b>{prev.title}</b></Link> : <span />}
        {next ? <Link href={`${base}/${next.slug}/`} style={{ textAlign: "right" }}>Next<b>{next.title}</b></Link> : <span />}
      </div>
    </>
  );
}

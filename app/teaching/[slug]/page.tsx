import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, pods } from "@/content/teaching";
import { Vid } from "@/components/EntryPage";

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = courses.find((x) => x.slug === slug);
  return c ? { title: c.title, description: c.short, openGraph: { images: [c.cover] } } : {};
}

const anchor = (i: number) => `work-${i + 1}`;

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = courses.findIndex((c) => c.slug === slug);
  if (i < 0) notFound();
  const c = courses[i];
  const prev = courses[i - 1], next = courses[i + 1];
  return (
    <>
      <div className="crumb"><Link href="/teaching/">Teaching</Link> / <b>{c.title}</b></div>
      <div className="entry course">
        <article>
          <h1>{c.title}</h1>
          <p className="meta">{c.code !== c.title ? `${c.code}, ` : ""}{c.terms}</p>
          <p className="authors">{c.instructors}</p>

          <h2>Summary</h2>
          {c.summary.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}

          <h2>Deliverables</h2>
          <ul className="plain">{c.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>

          <h2>Prerequisites</h2>
          <p>{c.prerequisites}</p>

          <h2>Student work</h2>
          <table className="tbl">
            <thead><tr><th className="n">#</th><th>Project</th><th>Students</th><th className="hide-s">Term</th></tr></thead>
            <tbody>
              {c.work.map((w, k) => (
                <tr key={k}>
                  <td className="n">{String(k + 1).padStart(2, "0")}</td>
                  <td><a className="lnk" href={`#${anchor(k)}`}>{w.project}</a>{w.link && <> · <Link className="lnk" href={w.link.href}>{w.link.text}</Link></>}</td>
                  <td>{w.students}</td>
                  <td className="hide-s n">{w.term}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {c.pods && (
            <>
              <h2 id="pods">Sensor pods, Fall 2026</h2>
              <p>Six student teams built working pods with the INFOTC 4980 Senior Capstone. Each pod has its enclosure files, assembly and run instructions, tools and materials, and photos of the build.</p>
              <table className="tbl">
                <thead><tr><th className="n">Pod</th><th>Name</th><th>Build files</th></tr></thead>
                <tbody>
                  {pods.map((p) => (
                    <tr key={p.pod}><td className="n">{p.pod}</td><td>{p.name || "—"}</td><td style={{ color: "var(--mute)" }}>Repository to be published</td></tr>
                  ))}
                </tbody>
              </table>
            </>
          )}

          {c.work.map((w, k) => (
            <section key={k} id={anchor(k)}>
              <h2>{String(k + 1).padStart(2, "0")} · {w.project}</h2>
              <p className="authors" style={{ margin: "0 0 6px" }}>{w.students}, {w.term}</p>
              {w.pages.map((p) => (
                <figure className="board" key={p}>
                  <a href={`/img/${c.slug}/page-${p}.jpg`} target="_blank" rel="noopener"><img src={`/img/${c.slug}/page-${p}.jpg`} alt={`${w.project}, ${w.students}`} loading="lazy" /></a>
                </figure>
              ))}
              {w.videos?.map((v) => <Vid key={v.src} src={v.src} cap={v.cap} sound />)}
            </section>
          ))}
        </article>
        <aside className="info" aria-label="Course information">
          <h4>Course</h4><ul><li>{c.code}</li></ul>
          <h4>Terms</h4><ul><li>{c.terms}</li></ul>
          <h4>Where</h4><ul><li>{c.place}</li></ul>
          <h4>Instructors</h4><ul>{c.instructors.split(", ").map((n) => <li key={n}>{n}</li>)}</ul>
          <h4>Student work</h4><ul>{c.work.map((w, k) => <li key={k}><a href={`#${anchor(k)}`}>{w.students.split(", ").length > 2 ? w.project.split(":")[0] : w.students}</a></li>)}</ul>
        </aside>
      </div>
      <div className="rule" />
      <div className="pager">
        {prev ? <Link href={`/teaching/${prev.slug}/`}>Previous<b>{prev.title}</b></Link> : <span />}
        {next ? <Link href={`/teaching/${next.slug}/`} style={{ textAlign: "right" }}>Next<b>{next.title}</b></Link> : <span />}
      </div>
    </>
  );
}

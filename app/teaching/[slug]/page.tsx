import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, type Work } from "@/content/teaching";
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

// "Spring 2026" -> 2026.1, "Fall 2025" -> 2025.3, "2018" -> 2018
function order(t: string) {
  const y = Number(t.match(/\d{4}/)?.[0] ?? 0);
  return y + (/spring/i.test(t) ? 0.1 : /summer/i.test(t) ? 0.2 : /fall/i.test(t) ? 0.3 : 0);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = courses.findIndex((c) => c.slug === slug);
  if (i < 0) notFound();
  const c = courses[i];
  const prev = courses[i - 1], next = courses[i + 1];
  const terms = [...new Set(c.work.map((w) => w.term))].sort((a, b) => order(b) - order(a));
  const href = (w: Work, k: number) => (w.slug ? `/teaching/${c.slug}/${w.slug}/` : `#${anchor(k)}`);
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
          <p className="note">Grouped by semester. Open a project to see its figures, videos and every file the students submitted.</p>
          {terms.map((t, ti) => (
            <details className="term" key={t} open={ti === 0}>
              <summary>{t}<span>{c.work.filter((w) => w.term === t).length} {c.work.filter((w) => w.term === t).length === 1 ? "project" : "projects"}</span></summary>
              <table className="tbl work">
                <thead><tr><th className="hide-s"></th><th>Project</th><th className="hide-s">Students</th><th className="n">Files</th></tr></thead>
                <tbody>
                  {c.work.map((w, k) => w.term !== t ? null : (
                    <tr key={k}>
                      <td className="hide-s cv">{w.cover ? <Link href={href(w, k)} tabIndex={-1} aria-hidden="true"><img src={w.cover} alt="" loading="lazy" /></Link> : w.pages ? <a href={href(w, k)} tabIndex={-1} aria-hidden="true"><img src={`/img/${c.slug}/page-${w.pages[0]}.jpg`} alt="" loading="lazy" /></a> : null}</td>
                      <td>
                        {w.slug ? <Link className="lnk" href={href(w, k)}>{w.project}</Link> : <a className="lnk" href={href(w, k)}>{w.project}</a>}
                        {w.link && <> · <Link className="lnk" href={w.link.href}>{w.link.text}</Link></>}
                        <span className="who">{w.students}</span>
                        {w.desc && <span className="desc">{w.desc}</span>}
                        {w.award && <span className="award">{w.award}</span>}
                      </td>
                      <td className="hide-s">{w.students}</td>
                      <td className="n">{w.slug ? <Link className="lnk" href={`${href(w, k)}#files`}>Files</Link> : <a className="lnk" href={href(w, k)}>Boards</a>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          ))}

          {c.work.map((w, k) => w.slug || !w.pages ? null : (
            <section key={k} id={anchor(k)}>
              <h2>{String(k + 1).padStart(2, "0")} · {w.project}</h2>
              <p className="authors" style={{ margin: "0 0 6px" }}>{w.students}, {w.term}</p>
              {w.pages?.map((p) => (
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
          <h4>Student work</h4><ul>{c.work.map((w, k) => <li key={k}><a href={href(w, k)}>{w.students.split(", ").length > 2 || w.slug?.startsWith("pod-") ? w.project.split(":")[0] : w.students}</a></li>)}</ul>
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

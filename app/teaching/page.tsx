import Card from "@/components/Card";
import { courses, philosophy } from "@/content/teaching";

export const metadata = { title: "Teaching" };

export default function Teaching() {
  const groups = ["University of Missouri", "Ahsanullah University of Science and Technology"] as const;
  return (
    <>
      <div className="philo">
        <div>
          <h1>{philosophy.lead}</h1>
          <p className="sec" style={{ marginTop: 28 }}>Before a class or a talk, I ask myself</p>
          <ul className="qs">{philosophy.questions.map((q) => <li key={q}>{q}</li>)}</ul>
        </div>
        <dl>
          {philosophy.points.map(([t, d]) => (
            <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
          ))}
        </dl>
      </div>
      {groups.map((g) => (
        <section key={g}>
          <p className="sec">{g === "University of Missouri" ? "University of Missouri, Department of Architectural Studies" : "Ahsanullah University of Science and Technology, Dhaka"}</p>
          <div className="grid">
            {courses.filter((c) => c.institution === g).map((c) => (
              <Card key={c.slug} href={`/teaching/${c.slug}/`} cover={c.cover} title={c.title} year={c.terms} short={c.short} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

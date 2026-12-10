import Card from "@/components/Card";
import { courses, philosophy } from "@/content/teaching";

export const metadata = { title: "Teaching" };

export default function Teaching() {
  const groups = ["University of Missouri", "Bangladesh University of Engineering and Technology", "Ahsanullah University of Science and Technology"] as const;
  const label = { "University of Missouri": "University of Missouri, Department of Architectural Studies", "Bangladesh University of Engineering and Technology": "Bangladesh University of Engineering and Technology, Dhaka (co-taught)", "Ahsanullah University of Science and Technology": "Ahsanullah University of Science and Technology, Dhaka" };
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
          <p className="sec">{label[g]}</p>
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

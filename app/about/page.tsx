export const metadata = { title: "About" };

const timeline: [string, string][] = [
  ["2024 – now", "Assistant Professor and Director, Spatial Intelligence Lab, Department of Architectural Studies, University of Missouri"],
  ["2019 – 2024", "PhD, Architectural Studies (Design Computing), University of Missouri"],
  ["2021 – 2022", "MA, Geography (Geospatial Intelligence), University of Missouri"],
  ["2021", "Visiting Professor, Department of Architecture, BUET, Dhaka"],
  ["2019", "Assistant Professor, Department of Architecture, Southeast University, Dhaka"],
  ["2015 – 2019", "Partner Architect, PoriLekh, Dhaka"],
  ["2014 – 2018", "Lecturer, then Assistant Professor, Department of Architecture, AUST, Dhaka"],
  ["2015 – 2017", "Master of Architecture (Sustainable Design), BUET, Dhaka"],
  ["2013", "Erasmus Mundus exchange semester, University of Évora, Portugal"],
  ["2009 – 2013", "Bachelor of Architecture, AUST, Dhaka"],
];

const honors: [string, string][] = [
  ["2026", "Best of Conference, Scholarship of Teaching and Learning, IDEC"],
  ["2025", "Best Paper Runner-Up, CAADRIA"],
  ["2025", "Writing Fellow, Arts and Science Writing Fellows Program, University of Missouri"],
  ["2024", "MIZZOU18 Award, Mizzou Alumni Association"],
  ["2023 – 2024", "Piper Fellowship, Department of Architectural Studies, University of Missouri"],
  ["2022", "1st Place, Student Poster, GEOINT Symposium, USGIF"],
  ["2021", "Young CAADRIA Award"],
];

const links: [string, string][] = [
  ["Google Scholar", "https://scholar.google.com/citations?user=ioj1szAAAAAJ&hl=en"],
  ["ORCID", "https://orcid.org/0000-0002-6128-8293"],
  ["Scopus", "https://www.scopus.com/authid/detail.uri?authorId=58030218200"],
  ["ResearchGate", "https://www.researchgate.net/profile/Jayedi-Aman"],
  ["LinkedIn", "https://www.linkedin.com/in/jayediaman/"],
  ["GitHub", "https://github.com/amanjayedi"],
];

export default function About() {
  return (
    <div className="about">
      <div><img className="portrait" src="/img/portrait.jpg" alt="Portrait of Jayedi Aman" /></div>
      <div className="txt">
        <div>
        <h1>Jayedi Aman, PhD</h1>
        <p className="role">Architect and Researcher, Architecture and Urban Informatics. Assistant Professor and Director, Spatial Intelligence Lab (SiL), Department of Architectural Studies, University of Missouri.</p>
        <p>I work across architecture, geography and computation. My work sits within urban informatics, and I try to keep it domain-agnostic, so the same methods can address energy, comfort, climate or perception. I develop AI-driven digital twins that help people plan, design and operate buildings and cities.</p>
        <p>Each twin brings three parts together. Emerging data, such as street view images, 3D scans, public posts and utility records, record the city. The physical lens asks how a place performs. The human-centric lens asks how people perceive it and behave in it. AI helps join them at a speed and scale that design can use. To me, a twin is also a kind of drawing: it selects, measures and projects, so someone has to decide what it shows and to whom.</p>
        <p>Through the Spatial Intelligence Lab, which I founded and direct, I mentor graduate and undergraduate researchers and share this work with communities and city partners.</p>

        <h2>CV and resume</h2>
        <div className="docs">
          <a href="/files/CV_JayediAman.pdf" target="_blank" rel="noopener">Curriculum vitae (PDF)</a>
          <a href="/files/Resume_JayediAman.pdf" target="_blank" rel="noopener">Resume (PDF)</a>
        </div>

        <h2>Course sites</h2>
        <div className="docs">
          <a href="https://archst4950.github.io/" target="_blank" rel="noopener">Parametric Design and Digital Fabrication, ARCHST 4950 / 7950</a>
          <a href="https://archst4325.github.io/" target="_blank" rel="noopener">Data-driven Design, ARCHST 4325RI / 7325</a>
        </div>

        </div>
        <div>
        <h2>Positions and education</h2>
        <table className="tl"><tbody>{timeline.map(([y, t]) => <tr key={t}><td>{y}</td><td>{t}</td></tr>)}</tbody></table>

        <h2>Selected honors</h2>
        <table className="tl"><tbody>{honors.map(([y, t]) => <tr key={t}><td>{y}</td><td>{t}</td></tr>)}</tbody></table>

        <h2>Contact</h2>
        <p style={{ margin: "0 0 6px" }}><a className="lnk" href="mailto:jayediaman@missouri.edu">jayediaman@missouri.edu</a><br />140 Stanley Hall, University of Missouri, Columbia, Missouri 65211</p>

        <h2>Elsewhere</h2>
        <div className="links">{links.map(([t, h]) => <a key={t} className="lnk" href={h} target="_blank" rel="noopener">{t}</a>)}</div>
        </div>
      </div>
    </div>
  );
}

import ProjectGrid from "@/components/ProjectGrid";
import { projects, themes } from "@/content/projects";

export default function Home() {
  return (
    <>
      <div className="intro">
        <h1><span className="kick">Architecture and Urban Informatics</span>Digital twins that join what a place measures with how people live in it.</h1>
        <p>Assistant Professor of Architectural Studies at the University of Missouri, where I direct the Spatial Intelligence Lab (SiL). Before academia I practiced as a partner architect at PoriLekh in Dhaka.</p>
      </div>
      <ProjectGrid items={projects.map(({ slug, cover, title, year, short, theme }) => ({ slug, cover, title, year, short, theme }))} themes={themes} />
    </>
  );
}

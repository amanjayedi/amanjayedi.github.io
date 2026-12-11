import ProjectGrid from "@/components/ProjectGrid";
import { projects, themes } from "@/content/projects";

export const metadata = { title: "Research" };

export default function Projects() {
  return (
    <div style={{ paddingTop: 30 }}>
      <ProjectGrid items={projects.map(({ slug, cover, title, year, short, theme }) => ({ slug, cover, title, year, short, theme }))} themes={themes} />
    </div>
  );
}

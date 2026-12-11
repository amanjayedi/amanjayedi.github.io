import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EntryPage from "@/components/EntryPage";
import { projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = projects.find((p) => p.slug === slug);
  return e ? { title: e.title, description: e.short, openGraph: { images: [e.cover] } } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  return <EntryPage e={projects[i]} section="Research" sectionHref="/projects/" prev={projects[i - 1]} next={projects[i + 1]} />;
}

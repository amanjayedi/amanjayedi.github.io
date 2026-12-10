import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EntryPage from "@/components/EntryPage";
import { practice } from "@/content/practice";

export function generateStaticParams() {
  return practice.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = practice.find((p) => p.slug === slug);
  return e ? { title: e.title, description: e.short, openGraph: { images: [e.cover] } } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = practice.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  return <EntryPage e={practice[i]} section="Practice" sectionHref="/practice/" prev={practice[i - 1]} next={practice[i + 1]} />;
}

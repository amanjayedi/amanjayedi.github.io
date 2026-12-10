import Card from "@/components/Card";
import { practice } from "@/content/practice";

export const metadata = { title: "Practice" };

export default function Practice() {
  return (
    <>
      <div className="intro">
        <h1>Selected works from PoriLekh, Dhaka, where I was a partner architect from 2015 to 2019.</h1>
        <p>Built work, public landscapes and national design competitions. On each I led the design concept and design development, and on most the project management and client coordination.</p>
      </div>
      <div className="grid">
        {practice.map((p) => (
          <Card key={p.slug} href={`/practice/${p.slug}/`} cover={p.cover} title={p.title} year={p.year} short={p.short} />
        ))}
      </div>
    </>
  );
}

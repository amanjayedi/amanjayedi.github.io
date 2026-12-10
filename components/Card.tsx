import Link from "next/link";

export default function Card({ href, cover, title, year, short }: { href: string; cover: string; title: string; year: string; short: string }) {
  return (
    <Link className="card" href={href}>
      <div className="im"><img src={cover} alt="" loading="lazy" /></div>
      <h3>{title} <em>— {year}</em></h3>
      <p>{short}</p>
    </Link>
  );
}

"use client";
import { useState } from "react";
import Card from "./Card";

type Item = { slug: string; cover: string; title: string; year: string; short: string; theme?: string };

export default function ProjectGrid({ items, themes }: { items: Item[]; themes: readonly string[] }) {
  const [cur, setCur] = useState("All");
  const all = ["All", ...themes];
  const shown = items.filter((p) => cur === "All" || p.theme === cur);
  return (
    <>
      <div className="chips" role="group" aria-label="Filter by research theme">
        {all.map((t) => (
          <button key={t} className={"chip" + (t === cur ? " on" : "")} aria-pressed={t === cur} onClick={() => setCur(t)}>
            {t}<span>{t === "All" ? items.length : items.filter((p) => p.theme === t).length}</span>
          </button>
        ))}
      </div>
      <div className="grid many">
        {shown.map((p) => (
          <Card key={p.slug} href={`/projects/${p.slug}/`} cover={p.cover} title={p.title} year={p.year} short={p.short} />
        ))}
      </div>
    </>
  );
}

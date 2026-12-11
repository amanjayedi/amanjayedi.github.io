"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Research", match: (p: string) => p === "/" || p.startsWith("/projects") },
  { href: "/teaching/", label: "Teaching", match: (p: string) => p.startsWith("/teaching") },
  { href: "/practice/", label: "Practice", match: (p: string) => p.startsWith("/practice") },
  { href: "/about/", label: "About", match: (p: string) => p.startsWith("/about") },
];

export default function Nav() {
  const p = usePathname() || "/";
  return (
    <nav className="tabs" aria-label="Main">
      {tabs.map((t) => (
        <Link key={t.href} href={t.href} className={t.match(p) ? "on" : undefined} aria-current={t.match(p) ? "page" : undefined}>
          {t.label}
        </Link>
      ))}
    </nav>
  );
}

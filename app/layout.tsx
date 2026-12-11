import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://amanjayedi.com"),
  title: { default: "Jayedi Aman, Architect and Researcher", template: "%s · Jayedi Aman" },
  description: "Jayedi Aman, PhD. Architect and educator working in architecture and urban informatics. Assistant Professor and Director of the Spatial Intelligence Lab, University of Missouri.",
  openGraph: { title: "Jayedi Aman, Architect and Researcher", images: ["/img/covers/pod.jpg"], type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="" />
        <link rel="stylesheet" href="https://use.typekit.net/oip7glk.css" />
      </head>
      <body>
        <div className="wrap">
          <header className="site">
            <span className="cross l" aria-hidden>+</span>
            <span className="cross r" aria-hidden>+</span>
            <Link className="name" href="/">Jayedi Aman<small>Architect and Researcher<span>Architecture and Urban Informatics</span></small></Link>
            <Nav />
          </header>
          <div className="rule" />
          <main>{children}</main>
          <div className="rule" />
          <footer className="site">
            <span>Spatial Intelligence Lab, Department of Architectural Studies, University of Missouri</span>
            <span>© {new Date().getFullYear()} Jayedi Aman</span>
          </footer>
        </div>
      </body>
    </html>
  );
}

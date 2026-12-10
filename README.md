# Jayedi Aman · Architect and Educator

**Live site: [amanjayedi.github.io](https://amanjayedi.github.io/)**

This is the portfolio website of Jayedi Aman, PhD. He is an Assistant Professor and the Director of the Spatial Intelligence Lab (SiL) in the Department of Architectural Studies at the University of Missouri. His work is in architecture and urban informatics. He builds AI-driven digital twins that join what a place measures with how people live in it.

## What's on the site

| Tab | Contents |
|---|---|
| [Projects](https://amanjayedi.github.io/) | 15 research projects, filterable by theme (Build It Green, Sensing and digital twins, Settlement resilience). Each page has the project text, figures, team and linked publications. |
| [Practice](https://amanjayedi.github.io/practice/) | Six works from PoriLekh, Dhaka (2014–2020): built projects, public landscapes and national competitions. |
| [Teaching](https://amanjayedi.github.io/teaching/) | Teaching philosophy, then seven courses. Each course has a summary, deliverables, prerequisites and a student work table linked to the students' boards. |
| [About](https://amanjayedi.github.io/about/) | Bio, positions and education, honors, contact, profile links, and the [CV](https://amanjayedi.github.io/files/CV_JayediAman.pdf) and [resume](https://amanjayedi.github.io/files/Resume_JayediAman.pdf). |

## Elsewhere

[Google Scholar](https://scholar.google.com/citations?user=ioj1szAAAAAJ&hl=en) · [ORCID](https://orcid.org/0000-0002-6128-8293) · [ResearchGate](https://www.researchgate.net/profile/Jayedi-Aman) · [LinkedIn](https://www.linkedin.com/in/jayediaman/) · [Sensor pod concepts](https://amanjayedi.github.io/sensor-pod-concepts/)

## How the site is built

- **Framework:** [Next.js](https://nextjs.org/) with static export (`output: "export"`), TypeScript and plain CSS.
- **Hosting:** GitHub Pages. The site is built and deployed by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`. In Settings, under Pages, Source must be set to **GitHub Actions**.
- **Type:** Neue Haas Grotesk Display and Text, through Adobe Fonts (kit `oip7glk`). The accent color is `#FD5E53`.

## Editing content

All text lives in `content/`. You don't need to touch the page code to change it.

| File | What it holds |
|---|---|
| `content/projects.ts` | Research projects, in display order: title, year, theme, summary, body blocks, info box and papers |
| `content/practice.ts` | Practice works |
| `content/teaching.ts` | Teaching philosophy, courses, student work and the sensor pod table |
| `app/about/page.tsx` | Bio, timeline, honors and links |

Images go in `public/img/<slug>/`, project covers in `public/img/covers/`, and PDFs in `public/files/`.

A project body is a list of blocks:

```ts
{ p: "A paragraph." }
{ h: "A subheading" }
{ img: "/img/slug/01.jpg", cap: "Caption." }
{ pair: ["/img/slug/02.jpg", "/img/slug/03.jpg"], caps: ["Left.", "Right."] }
{ video: "Caption", youtube: "VIDEO_ID" }   // leave out youtube to show a placeholder
```

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

© Jayedi Aman. The text and images are not open-licensed. Student work appears with the students' permission.

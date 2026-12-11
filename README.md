# Jayedi Aman · Architect and Researcher, Architecture and Urban Informatics

**Live site: [amanjayedi.com](https://amanjayedi.com/)** (also at amanjayedi.github.io)

This is the portfolio website of Jayedi Aman, PhD. He is an Assistant Professor and the Director of the Spatial Intelligence Lab (SiL) in the Department of Architectural Studies at the University of Missouri. His work is in architecture and urban informatics. He builds AI-driven digital twins that join what a place measures with how people live in it.

## What's on the site

| Tab | Contents |
|---|---|
| [Research](https://amanjayedi.com/) | 15 research projects, filterable by theme (Build It Green, Sensing and digital twins, Settlement resilience). Each page has the project text, figures, team and linked publications. |
| [Teaching](https://amanjayedi.com/teaching/) | Teaching philosophy, then eight courses at Missouri, BUET and AUST. Student work is grouped by semester, and each project has its own page with figures, videos and every submitted file. |
| [Practice](https://amanjayedi.com/practice/) | Six works from PoriLekh, Dhaka (2014–2020): built projects, public landscapes and national competitions. |
| [About](https://amanjayedi.com/about/) | Bio, positions and education, honors, contact, profile links, and the [CV](https://amanjayedi.com/files/CV_JayediAman.pdf) and [resume](https://amanjayedi.com/files/Resume_JayediAman.pdf). |

## Elsewhere

[Google Scholar](https://scholar.google.com/citations?user=ioj1szAAAAAJ&hl=en) · [ORCID](https://orcid.org/0000-0002-6128-8293) · [ResearchGate](https://www.researchgate.net/profile/Jayedi-Aman) · [LinkedIn](https://www.linkedin.com/in/jayediaman/) · [Sensor pod concepts](https://amanjayedi.github.io/sensor-pod-concepts/)

## How the site is built

- **Framework:** [Next.js](https://nextjs.org/) with static export (`output: "export"`), TypeScript and plain CSS.
- **Hosting:** GitHub Pages. The built site is also committed at the repository root (`index.html`, `_next/`, `projects/` and so on), so Pages serves it whether its source is a branch or GitHub Actions. After editing content, run `./scripts/sync-root.sh` and commit. Images, videos and PDFs live in `img/`, `video/` and `files/` at the root; `public/` links to them.
- **Type:** Neue Haas Grotesk Display and Text, through Adobe Fonts (kit `oip7glk`). The accent color is `#FD5E53`.

## Editing content

All text lives in `content/`. You don't need to touch the page code to change it.

| File | What it holds |
|---|---|
| `content/projects.ts` | Research projects, in display order: title, year, theme, summary, body blocks, info box and papers |
| `content/practice.ts` | Practice works |
| `content/teaching.ts` | Teaching philosophy, courses, student work and the sensor pod table |
| `app/about/page.tsx` | Bio, timeline, honors and links |

Images go in `img/<slug>/`, project covers in `img/covers/`, videos in `video/` and PDFs in `files/`.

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
./scripts/sync-root.sh   # build and copy the site to the repository root before committing
```

© Jayedi Aman. The text and images are not open-licensed. Student work appears with the students' permission.

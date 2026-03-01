# Roos — Portfolio

Personal portfolio based on the Figma design (Dump), built with **Next.js**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Light & dark mode** — Toggle in the header; preference is stored in `localStorage` and respects `prefers-color-scheme` on first visit.
- **Accessible** — Semantic HTML, skip link, focus-visible outlines, ARIA where needed, keyboard navigation, sufficient contrast.
- **Responsive** — Mobile menu in the header on small screens; layout adapts to viewport.
- **Reusable components** — `Button`, `ButtonLink`, `Header`, `Hero`, `ProjectCard`, `ProjectsSection`, `BlogSection`, `Footer`, `ThemeToggle`, `SkipLink`, and decorative elements.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Assets

Hero and decorative images use temporary Figma MCP asset URLs (valid ~7 days). For production, replace the URLs in `app/constants.ts` with your own hosted images.

## Project structure

- `app/` — Layout, theme provider, globals, page, constants.
- `components/` — UI components (Header, Hero, ProjectCard, Button, etc.).

# Jehu Ruiz — Portfolio

A one-page personal portfolio: intro, about, experience, projects and contact, with a sticky navbar that follows your scroll position.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router, Cache Components)
- React 19
- Tailwind CSS 4 (theme tokens in `src/app/globals.css`)
- TypeScript
- EB Garamond via `next/font`

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command             | What it does                              |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Start the development server              |
| `npm run build`     | Build for production                      |
| `npm run start`     | Serve the production build                |
| `npm run lint`      | Run ESLint                                |
| `npm run typecheck` | Generate route types and run TypeScript   |

## Editing content

Most text lives in two files:

- `src/lib/site.ts` — name, contact email, navbar tabs and section order
- `src/lib/content.ts` — intro, about, experience, projects and contact copy

Sections alternate between dark and light backgrounds automatically, based on their order in `PAGE_SECTIONS`.

## Project structure

```
src/
├── app/                 # Layout, page and global styles
├── assets/              # Images imported by components
├── components/
│   ├── sections/        # One component per page section
│   └── shared/          # Navbar, footer, section, card, carousel, ...
├── hooks/               # use-active-section (scroll tracking)
└── lib/                 # Site config and content
```

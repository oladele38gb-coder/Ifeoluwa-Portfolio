# Ife's portfolio

Next.js 16 + Tailwind 4 + Motion. White-first design with black and violet (`#6D28D9`) accents.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Deploy by importing the repo into Vercel (no extra config needed).

## Before launch

| What | Where |
|---|---|
| Resume PDF | Add `public/resume.pdf` (the header and About page link to it) |
| Real client reviews | `src/data/reviews.ts`: replace the quotes and remove `placeholder: true` |
| Blog posts | `content/blog/*.md`: the four posts are samples (`sample: true` shows a badge). Edit or delete them |
| About copy | `src/app/about/page.tsx`: drafted from the old site, so check the timeline and numbers |

## Where things live

- **Contact details, WhatsApp, socials, clock city**: `src/data/site.ts`
- **Case studies, selected work, more work**: `src/data/projects.ts`
- **Orbit tools** (logo, ring, bubble size): `src/data/tools.ts`, logos in `public/tools/`
- **Orbit animation**: `src/components/ToolsOrbit.tsx`
- **Colours and fonts**: `src/app/globals.css` (`@theme`) and `src/app/layout.tsx`

## Adding a blog post

Create `content/blog/my-post.md`:

```md
---
title: "Post title"
excerpt: "One or two sentences."
date: "2026-12-01"
category: "UI/UX"
readTime: "4 min read"
---

Markdown content…
```

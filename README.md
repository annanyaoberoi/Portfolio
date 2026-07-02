# AO.SEC — Annanya Oberoi Portfolio

A video-game/HUD-styled portfolio site for Annanya Oberoi: matrix-rain background, scanline overlay, a 3D wireframe globe with live attack-arc traces, XP skill bars, "mission select" project cards, a quest-log resume, and an encrypted-channel contact form.

## Stack

- **React 19** + **Vite** (static build)
- **React Router 7** — routes: `/`, `/projects`, `/projects/:slug`, `/resume`, `/contact`
- **Tailwind CSS 4** — design tokens in [src/index.css](src/index.css)
- **Framer Motion** — page transitions, card tilt, skill bars, achievement toast
- **React Three Fiber + drei** — hero globe scene, isolated in [src/3d/](src/3d/)

## Run it

```bash
npm install
npm run dev      # dev server
npm run build    # static production build → dist/
npm run preview  # serve the production build locally
```

## Editing content

All copy/content lives in data files — no layout code needs touching:

| File | Contents |
| --- | --- |
| [src/data/profile.js](src/data/profile.js) | Name, branding, bio, stats, email, social links |
| [src/data/projects.js](src/data/projects.js) | Project case files (set `featured: true` to show on `/projects`) |
| [src/data/skills.js](src/data/skills.js) | XP-bar skills and levels |
| [src/data/timeline.js](src/data/timeline.js) | Experience quests, education, certifications |
| [src/data/contact.js](src/data/contact.js) | Contact form submit handler (mailto fallback — swap in a real backend here) |

The downloadable resume is `public/Annanya_Oberoi_Resume.pdf` — replace the file to update it.

### TODO before going live

- Add repo/demo links for the non-featured projects in `projects.js` (currently `null`, which hides the buttons).
- Review project detail copy in `projects.js` — objectives/process/results were expanded from resume bullets and repo READMEs.

## Accessibility & performance

- `prefers-reduced-motion` disables the rain, tilt, scramble effects, and 3D scene (static SVG fallback), and renders skill bars filled.
- On mobile/touch: bottom HUD tab-bar nav, stacked layouts, static hero fallback instead of the WebGL canvas, no matrix rain.
- The three.js bundle is lazy-loaded only when the 3D scene actually mounts.

## Deploying

Any static host works (`dist/` after `npm run build`). The site uses BrowserRouter, so configure an SPA fallback (serve `index.html` for unknown paths — e.g. Netlify `_redirects`, Vercel default, GitHub Pages 404 trick).

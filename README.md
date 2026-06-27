# Vignesh Mallya — Portfolio

**React · TypeScript · GSAP · Three.js · WebGL · Vite**

## Stack
| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite 5 |
| Animation | GSAP 3 + ScrollTrigger |
| 3D / WebGL | Three.js (Techstack ball-pit) |
| Styling | CSS custom properties (dark/light tokens) |
| i18n | Hand-rolled DE / EN toggle |

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:3000)
npm run dev

# 3. Production build
npm run build

# 4. Preview production build
npm run preview
```

## Folder structure

```
vite-portfolio/
├── public/
│   ├── favicon.svg
│   └── tech/          ← drop tech logo PNGs here
├── src/
│   ├── main.tsx       ← entry point
│   ├── App.tsx        ← root, theme + lang state
│   ├── i18n/
│   │   └── index.ts   ← all DE / EN copy
│   ├── types/
│   │   └── index.ts   ← TypeScript interfaces
│   ├── hooks/
│   │   ├── useTypewriter.ts
│   │   └── useScrollEntrance.ts
│   ├── styles/
│   │   └── globals.css  ← design tokens + all section styles
│   └── components/
│       ├── shared/      ← icons.tsx, SectionTag.tsx
│       ├── Loader/      ← canvas physics ball-drop
│       ├── Nav/
│       ├── Hero/        ← GSAP entrance + typewriter
│       ├── About/
│       ├── Skills/
│       ├── Techstack/   ← Three.js WebGL ball-pit
│       ├── Projects/
│       ├── Experience/
│       ├── Blog/
│       ├── Contact/
│       └── Footer/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tsconfig.app.json
```

## Personalising

### Your photo
Replace the placeholder in `Hero.tsx` (`hero-photo` div) with an `<img>` tag pointing to your photo in `/public/`.

### Your content
All copy lives in `src/i18n/index.ts` — edit the `de` and `en` objects.

### Tech logos
Drop square PNGs (≥200 × 200 px, transparent background) into `public/tech/`.
See `public/tech/README.md` for exact filenames.

### Social links / GitHub URLs
Search for `github.com/vignesh` in `src/i18n/index.ts` and replace with your real handles.

### Colors
All design tokens are CSS custom properties in `src/styles/globals.css`:
```css
--accent:       #1e5fcc
--accent-hover: #2979ff
--surface:      #0f1e38
```

## GSAP animations
Every section uses `gsap.context()` with `ScrollTrigger` for entrance animations.
To adjust timing / easing edit the `useEffect` inside each component.

## Three.js ball-pit
`src/components/Techstack/Techstack.tsx` — custom 2D physics (gravity, wall bounce, circle-circle collision, pointer drag/repel) rendered as 3D spheres via WebGLRenderer + OrthographicCamera. No physics engine dependency needed.

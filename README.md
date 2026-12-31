# J8SLAY

A React + Vite site built from the original J8SLAY celestial design: thirteen lightning rays, planet pages and a spinning Earth. Click the Earth three times quickly for the hidden Dream screen. A comet crosses at 3:33 a.m. Songs stay hidden until a spin lands on a house, planet or constellation that holds one, going by their tags in `src/songData.ts`.

## Development

Install dependencies with `npm install`, then use `npm run dev`. The app entry point is `src/main.tsx`, the homepage lives in `src/Home.tsx`, and active styles live in `src/index.css`.

## Deployment

Netlify uses the build command and `dist` publish directory defined in `netlify.toml`. The site runs independently of Figma.

## Content

Songs live in `src/songData.ts`, with covers in `public/covers`. They show at `/songs` and `/songs/<slug>`, and play through BandLab's embedded player. Pages without content yet say so. Replace those states in `src/Home.tsx` with real content as it becomes available.

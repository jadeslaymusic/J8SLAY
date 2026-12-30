# J8SLAY

**Live site: [j8slay.org](https://j8slay.org)**

- Songs: [j8slay.org/songs](https://j8slay.org/songs)
- Bookings: [j8slay.org/bookwithme](https://j8slay.org/bookwithme)

A React + Vite site with an interactive celestial wheel, random destination selection, and Music, Dreams, Archive, Lore, Live, and About panels. The interface adapts to mobile and supports keyboard navigation and reduced motion.

## Development

Install dependencies with `npm install`, then use `npm run dev`. The app entry point is `src/main.tsx`, page content lives in `src/App.tsx`, and active styles live in `src/index.css`.

## Deployment

Netlify uses the build command and `dist` publish directory defined in `netlify.toml`, and publishes the `main` branch to [j8slay.org](https://j8slay.org). The site runs independently of Figma.

## Content

Songs live in `src/songs.ts`, with covers in `public/covers`. They show at `/songs` and `/songs/<slug>`, and play through BandLab's embedded player. No zines or confirmed event dates are included in the repository. The corresponding panels display empty states. Replace those states in `src/App.tsx` with real content as it becomes available. The wheel currently selects a section to explore; it does not play audio.

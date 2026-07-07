# AGENTS.md

This project is a compact TanStack Start product landing site prepared for Netlify deployment.

## Architecture

- `src/routes/__root.tsx` defines the root HTML shell, metadata, and global stylesheet import.
- `src/routes/index.tsx` renders the home page and links each product to its detail route.
- `src/routes/products/$productId.tsx` renders product detail pages using TanStack Router loader data.
- `src/data/products.ts` is the source of truth for the starter product catalog.
- `src/styles.css` contains global Tailwind CSS import and base typography styles.
- `public/` stores static assets such as the favicon and placeholder image.
- `netlify.toml` configures the Netlify build command and publish directory.

## Conventions

Use TypeScript and React function components. Keep route components in `src/routes` and shared data in `src/data`. Import local source files with the `@/` alias when practical, which maps to `src/*`.

Styling is handled with Tailwind CSS utility classes plus small global base rules in `src/styles.css`. Keep the visual system restrained, accessible, and responsive; avoid adding a separate component library unless the interface grows enough to justify it.

## Deployment Notes

Netlify builds the app with `vite build` and publishes `dist/client`. The Vite config includes `@netlify/vite-plugin-tanstack-start`, so Netlify-specific output is handled by the framework integration.

Do not commit generated build output. The validation and deployment pipeline installs dependencies and runs the configured build automatically.

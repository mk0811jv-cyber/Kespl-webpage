# Field Notes Launch Kit

Field Notes Launch Kit is a small deploy-ready product landing site built for Netlify. It provides a responsive home page, a product detail route, starter product data, and Netlify build configuration that can be customized into a real launch page.

## Key Technologies

- TanStack Start with TanStack Router for file-based routing
- React 19 for the UI
- Vite 7 for local development and production builds
- Tailwind CSS 4 for styling
- Netlify's TanStack Start Vite plugin for deployment

## Local Development

Install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

The Netlify deployment uses `vite build` and publishes `dist/client`, as configured in `netlify.toml`.

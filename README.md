# Bencch homepage

A responsive Next.js App Router recreation of https://diverse-favorites-791671.framer.app/.

## Development

```sh
npm install
npm run dev
```

Open http://localhost:3000.

## Validation and production

```sh
npm run lint
npm run build
npm start
```

## Project structure

- `src/app/page.tsx`: homepage sections, navigation menus, workflow accordion, and testimonial carousel.
- `src/app/globals.css`: desktop, tablet, mobile, and reduced-motion styles.
- `src/app/layout.tsx`: site metadata and root layout.
- `public/assets/`: original reference artwork, logos, and photographs.
- `public/fonts/`: locally hosted Inter and Inter Display fonts from the reference.

Only the homepage is recreated. Navigation to other pages points to the original Framer site; login points to the reference dashboard. Get Started links consistently lead to the reference’s get-started page rather than its template purchase link. Payroll cards are presentation images, as in the reference, not live payroll forms.

Original source assets and homepage copy are retained for fidelity. The Framer editor and promotional overlays are excluded.

## Optional Sites preview

`npm run build:sites` produces a Next.js static export and packages it into a standalone Cloudflare Worker in `dist/server/index.js`. The normal `npm run build` and `npm start` workflow remains available. Re-run the regular build before using `npm start` after a static export. `.openai/hosting.json` identifies the private Sites preview.

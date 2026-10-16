# Bencch

Responsive Next.js App Router recreation of https://diverse-favorites-791671.framer.app/ with local artwork and fonts.

## Development

```sh
npm install
npm run dev
```

Open http://localhost:3000. Run `npm run lint` and `npm run build` for validation; `npm start` runs the production app.

## Pages

The homepage, three product pages, three audience pages, pricing, demo request, blog listing and nine articles, contact, terms, and privacy are implemented locally. About and Resources remain links to the reference, as requested. Login opens the existing dashboard.

Shared navigation and footer live in `src/app/components/site-chrome.tsx`. Route-aware card/section transitions live in `site-frame.tsx` and `PageMotion.tsx`. The NEW announcement retains its animated border. All continuous and entrance animations respect reduced-motion preferences.

`src/app/[slug]/page.tsx` statically generates the main pages; `src/app/blog/[slug]/page.tsx` generates articles. Content is in `src/app/data/`. Layouts and interactions are in `components/marketing.tsx`, `components/page-interactions.tsx`, and `marketing.css`.

Blog search, pricing tabs, FAQ accordions, responsive menus, and client-side form validation work without a backend. Reference article and legal copy includes template placeholder content and is retained for fidelity; replace it with approved Bencch content before a public launch.

## Demo request form

The `/get-started` form posts to the Bencch client API: `POST ${NEXT_PUBLIC_API_URL}/demo-requests` (public, no auth). Copy `.env.example` to `.env.local` — dev uses `NEXT_PUBLIC_API_URL=https://api.collectwire-dev.com/client`, the same variable as bencch-client-app-web. `NEXT_PUBLIC_*` values are inlined at build time, so set them in the deploy environment and rebuild after changes.

- Payload contract and enum values: `src/models/DemoRequest.ts` (mirrors `SubmitDemoRequestDto` in the API docs).
- Validation: `src/schemas/demoRequest.ts`. UI labels → API values: `src/contents/LeadFormData.ts`.
- Request + errors: `src/helpers/demo-request/api/submitDemoRequest.ts`, `src/helpers/api/errorHelpers.ts`.
- Feedback uses toasts (`useApiToast`). A 201 clears the form; errors keep the entered details.

The request is made from the browser, so the API must allow the site's origin via CORS (including the local dev port).

## Checks

```sh
npm run lint && npm run typecheck && npm test && npm run build && npm run build:sites
```

## Optional Sites preview

`npm run build:sites` produces a Next.js static export and packages it into a standalone Cloudflare Worker in `dist/server/index.js`. The normal Next.js build remains available. Re-run `npm run build` before `npm start` after a static export. `.openai/hosting.json` identifies the existing private Sites preview.

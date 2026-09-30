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

Shared navigation and footer live in `src/app/components/site-chrome.tsx`. Route-aware card/section transitions live in `site-frame.tsx` and `page-motion.tsx`. The NEW announcement retains its animated border. All continuous and entrance animations respect reduced-motion preferences.

`src/app/[slug]/page.tsx` statically generates the main pages; `src/app/blog/[slug]/page.tsx` generates articles. Content is in `src/app/data/`. Layouts and interactions are in `components/marketing.tsx`, `components/page-interactions.tsx`, and `marketing.css`.

Blog search, pricing tabs, FAQ accordions, responsive menus, and client-side form validation work without a backend. Reference article and legal copy includes template placeholder content and is retained for fidelity; replace it with approved Bencch content before a public launch.

## Connecting the forms later

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_CONTACT_ENDPOINT` to the submission API URL, then rebuild. Until configured, forms make no network requests and clearly state that details have not been sent.

The endpoint receives a JSON POST with `kind` (`demo` or `contact`) and field names from `LeadForm`. Demo payloads contain `fullName`, `email`, `phone`, `company`, `teamComposition`, `headcount`, `timeline`, and a `features` array. Contact payloads contain `firstName`, `lastName`, `email`, `subject`, `message`, and an empty `features` array. A successful 2xx response clears the form and confirms delivery; network and non-2xx errors preserve the entered details. Configure CORS for cross-origin endpoints. Validate, rate-limit, and deliver messages on the backend; never put API secrets in public environment variables.

## Optional Sites preview

`npm run build:sites` produces a Next.js static export and packages it into a standalone Cloudflare Worker in `dist/server/index.js`. The normal Next.js build remains available. Re-run `npm run build` before `npm start` after a static export. `.openai/hosting.json` identifies the existing private Sites preview.

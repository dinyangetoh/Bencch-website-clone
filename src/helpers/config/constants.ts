/**
 * Client API base URL, e.g. `https://api.collectwire-dev.com/client`.
 * Endpoint paths are appended to it (`/demo-requests`). Set per environment
 * via `NEXT_PUBLIC_API_URL` — inlined at build time, so rebuild after changing it.
 */
export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");

/** Default social share image (public/bencch-og-image.png, 1200×630). */
export const OG_IMAGE = {
  url: "/bencch-og-image.png",
  width: 1200,
  height: 630,
  alt: "Bencch — Payroll & Workforce Intelligence for teams across Africa",
};

import { execFileSync } from "node:child_process";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// Produce a standard Next.js static export without changing the regular build.
execFileSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], {
  stdio: "inherit",
  env: { ...process.env, BENCCH_STATIC_EXPORT: "1" },
});

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};
const files = {};
async function collect(directory = "out") {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) await collect(filename);
    else {
      files[`/${path.relative("out", filename).split(path.sep).join("/")}`] = {
        type: types[path.extname(filename)] ?? "application/octet-stream",
        data: (await readFile(filename)).toString("base64"),
      };
    }
  }
}
await collect();

// Self-contained Worker: the exported assets are bundled with the entrypoint,
// so this preview needs no runtime dependencies or external asset binding.
const worker = `const files = ${JSON.stringify(files)};
export default {
  async fetch(request) {
    if (!['GET', 'HEAD'].includes(request.method)) {
      return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    let pathname;
    try { pathname = decodeURIComponent(new URL(request.url).pathname); }
    catch { return new Response('Bad request', { status: 400 }); }
    const found = files[pathname] ?? files[pathname + '.html'] ?? files[pathname.replace(/\\/$/, '') + '/index.html'];
    const file = found ?? files['/404.html'];
    if (!file) return new Response('Not found', { status: 404 });
    const body = request.method === 'HEAD' ? null : Uint8Array.from(atob(file.data), char => char.charCodeAt(0));
    return new Response(body, {
      status: found ? 200 : 404,
      headers: {
        'Content-Type': file.type,
        'Cache-Control': file.type.startsWith('text/html') ? 'no-cache' : pathname.startsWith('/_next/static/') ? 'public, max-age=31536000, immutable' : 'public, max-age=3600',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  },
};
`;
await mkdir("dist/server", { recursive: true });
await writeFile("dist/server/index.js", worker);
console.log(`Packaged ${Object.keys(files).length} exported files for Sites.`);

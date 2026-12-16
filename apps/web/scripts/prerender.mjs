// After `vite build` (0131): renders the landing page to static HTML inside dist/index.html, and sets the
// page's title, description and structured data from packages/content (src/landing/prerender.tsx).
// Search engines and link previews then read the real page without running scripts; in the browser,
// the app replaces the static page with the live one.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const file = resolve(root, "dist/index.html");

const vite = await createServer({
  root,
  configFile: resolve(root, "vite.config.ts"),
  server: { middlewareMode: true, hmr: false },
  appType: "custom",
  logLevel: "error",
});
let out;
try {
  const { render } = await vite.ssrLoadModule("/src/landing/prerender.tsx");
  out = render();
} finally {
  await vite.close();
}

const attr = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const text = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Replaces exactly one match, or stops the build: a silent miss would ship a page without its text. */
function once(page, pattern, replacement, what) {
  const matches = page.match(new RegExp(pattern, "g"));
  if (matches?.length !== 1)
    throw new Error(`prerender: expected one ${what} in dist/index.html, found ${matches?.length ?? 0}`);
  return page.replace(new RegExp(pattern), () => replacement);
}

let page = readFileSync(file, "utf8");
page = once(page, "<title>[^<]*</title>", `<title>${text(out.title)}</title>`, "<title>");
page = once(
  page,
  '<meta\\s+name="description"\\s+content="[^"]*"\\s*/>',
  `<meta name="description" content="${attr(out.description)}" />`,
  "description",
);
page = once(
  page,
  "</head>",
  `${out.jsonLd.map((d) => `    <script type="application/ld+json">${d}</script>`).join("\n")}\n  </head>`,
  "</head>",
);
page = once(page, '<div id="root"></div>', `<div id="root">${out.html}</div>`, "empty #root");
writeFileSync(file, page);
console.log(`prerender: landing page written into dist/index.html (${Math.round(out.html.length / 1024)} kB of HTML)`);

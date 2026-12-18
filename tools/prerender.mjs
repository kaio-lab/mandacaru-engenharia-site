// Gera uma página HTML pronta (com conteúdo, título, descrição e dados estruturados) para cada rota,
// além de sitemap.xml, robots.txt e 404.html. Roda depois do build do cliente e do build SSR.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");
const { render, staticPaths, seoConfig } = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);
const template = readFileSync(join(dist, "index.html"), "utf8");

const page = (path) => {
  const { html, head } = render(path);
  return template.replace("<!--seo-head-->", head).replace("<!--app-html-->", html);
};

const paths = staticPaths();
for (const path of paths) {
  const file = path === "/" ? join(dist, "index.html") : join(dist, path.slice(1), "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(path));
}
writeFileSync(join(dist, "404.html"), page("/404"));

const today = new Date().toISOString().slice(0, 10);
const site = seoConfig.siteUrl;
writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${site}${p === "/" ? "/" : `${p}/`}</loc><lastmod>${today}</lastmod></url>`).join("\n")}\n</urlset>\n`);
writeFileSync(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
rmSync(ssrDir, { recursive: true, force: true });
console.log(`Pré-renderizadas ${paths.length} páginas + 404, sitemap.xml e robots.txt.`);

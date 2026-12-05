import { publications } from "../content/publications";
import { featuredWork } from "../content/work";
import { notes } from "../content/notes";

const staticPages = [
  "/",
  "/cv/",
  "/about/",
  "/publications/",
  "/news/",
  "/notes/",
];

const formatUrl = (siteUrl, path) => new URL(path, siteUrl).href;

const escapeXml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");

export async function GET(context) {
  const siteUrl = context.site?.href ?? "https://mfranck340.github.io/";

  const urls = [
    ...staticPages,
    ...featuredWork.map((project) => `/work/${project.slug}/`),
    ...publications.map((publication) => `/publications/${publication.slug}/`),
    ...notes.map((note) => `/notes/${note.slug}/`),
  ];

  const uniqueUrls = Array.from(new Set(urls.map((path) => formatUrl(siteUrl, path))));
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${uniqueUrls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`).join("\n")}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}

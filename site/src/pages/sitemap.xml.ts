import type { APIRoute } from "astro";
import { experiences, projets } from "../lib/catalogue";

const siteUrl = "https://moiseplacier.github.io/moise-placier-portfolio";

const staticPaths = [
  "/",
  "/prestations/",
  "/experiences/",
  "/projets/",
  "/mentions-legales/"
];

const xmlEscape = (value: string) => value.replace(/&/g, "&amp;");

export const GET: APIRoute = () => {
  const paths = [
    ...staticPaths,
    ...experiences.map((experience) => `/experiences/${experience.id}/`),
    ...projets.map((projet) => `/projets/${projet.id}/`)
  ];

  const urls = paths
    .map((path) => `  <url><loc>${xmlEscape(`${siteUrl}${path}`)}</loc></url>`)
    .join("\n");

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { "Content-Type": "application/xml; charset=utf-8" }
  });
};

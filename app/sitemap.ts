import type { MetadataRoute } from "next";
import { knowledgeArticles } from "@/lib/knowledge";
import { siteConfig } from "@/lib/siteConfig";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/webhosting/", "/hosting-vergelijken/", "/hosting-voor-ondernemers/",
    "/wordpress-hosting/", "/cloud86-review/", "/cloud86-webhosting/",
    "/hosting-vanuit-de-praktijk/", "/over-ons/", "/contact/", "/kennisbank/",
    "/affiliatebeleid/", "/privacyverklaring/", "/cookiebeleid/", "/disclaimer/",
  ];
  const allPaths = [...paths, ...knowledgeArticles.map((article) => `/kennisbank/${article.slug}/`)];
  return allPaths.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    lastModified: new Date(siteConfig.reviewedOnISO),
    changeFrequency: path.startsWith("/kennisbank/") ? "monthly" : "weekly",
    priority: path === "/" ? 1 : path.includes("cloud86") || path === "/hosting-vergelijken/" ? 0.8 : 0.7,
  }));
}

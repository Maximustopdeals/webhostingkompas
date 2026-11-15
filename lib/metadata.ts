import type { Metadata } from "next";
import { siteConfig } from "./siteConfig";

export function createMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const canonical = new URL(path, siteConfig.url).toString();
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "nl_NL",
      siteName: siteConfig.name,
      title,
      description,
      url: canonical,
      images: [
        {
          url: "/images/og-webhostingkompas.png",
          width: 1200,
          height: 630,
          alt: "WebhostingKompas, de weg naar de juiste webhosting",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/og-webhostingkompas.png"],
    },
  };
}

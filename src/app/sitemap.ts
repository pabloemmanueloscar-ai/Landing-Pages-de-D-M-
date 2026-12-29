import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteOrigin) return [];

  return [
    {
      url: new URL("/", siteOrigin).toString(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

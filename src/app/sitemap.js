import { SITE_URL } from "@/data/portfolio";

export default function sitemap() {
  return [
    {
      url: SITE_URL,
      lastModified: new Date("2026-12-28"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

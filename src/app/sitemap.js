export default function sitemap() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://anas-developer-portfolio.vercel.app";

  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-17"),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}

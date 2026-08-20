import type { MetadataRoute } from "next";

const sitemap = (): MetadataRoute.Sitemap => [
  {
    url: "https://vapd.vercel.app",
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    url: "https://vapd.vercel.app/test",
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.9,
  },
];

export default sitemap;
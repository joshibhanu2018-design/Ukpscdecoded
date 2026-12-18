import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/articles";
import { getActivePackages, isListed } from "@/lib/packages";

const baseUrl = "https://www.ukpscdecoded.in";

// Rebuilt at most hourly, so new courses appear without a deploy.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const courses = await getActivePackages().catch(() => []);
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/answer-key`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/free-content`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/current-affairs`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pyq-tracker`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/buy-book`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // Exam pages (Lower PCS & RO/ARO is the main one from Nov 2026).
    ...[
      { path: "/lower-pcs", priority: 0.95 },
      { path: "/lower-pcs/full-length-tests", priority: 0.8 },
      // Free exam guides (static, Hindi + English) that bring search visitors to /lower-pcs.
      { path: "/ukpsc-lower-pcs-2026", priority: 0.95 },
      { path: "/ukpsc-lower-pcs-answer-key-2026", priority: 0.95 },
      { path: "/ukpsc-ro-aro", priority: 0.9 },
      { path: "/ukpsc-tri", priority: 0.9 },
      { path: "/ukpsc-previous-year-papers", priority: 0.85 },
      { path: "/ukpsc-upper-pcs-2026-question-paper", priority: 0.85 },
      { path: "/uttarakhand-gk-quiz", priority: 0.85 },
      { path: "/ukpsc-faq", priority: 0.8 },
      { path: "/bhanu-joshi", priority: 0.6 },
      { path: "/tri", priority: 0.85 },
      { path: "/uksssc", priority: 0.85 },
      { path: "/upper-pcs", priority: 0.8 },
      { path: "/solo-packs", priority: 0.7 },
    ].map(({ path, priority }) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority,
    })),
    {
      url: `${baseUrl}/courses`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/test-series`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/refund-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/delete-account`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    // One entry per article, so new articles are indexed automatically.
    {
      url: `${baseUrl}/buy-ebooks`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...courses
      .filter((p) => isListed(p))
      .map((p) => ({
        url: `${baseUrl}/courses/${p.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
    ...getAllArticles().map((article) => ({
      url: `${baseUrl}/articles/${article.slug}`,
      lastModified: new Date(article.date),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}

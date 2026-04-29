import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/blog";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://furix.ai";

const STATIC_ROUTES: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },

  { path: "/platform", priority: 0.9, changeFrequency: "monthly" },
  { path: "/platform/ai-risk-management", priority: 0.8, changeFrequency: "monthly" },
  { path: "/platform/ai-threat-detection", priority: 0.8, changeFrequency: "monthly" },
  { path: "/platform/asset-inventory", priority: 0.8, changeFrequency: "monthly" },
  { path: "/platform/cloud-security", priority: 0.8, changeFrequency: "monthly" },
  { path: "/platform/compliance", priority: 0.8, changeFrequency: "monthly" },
  { path: "/platform/siem", priority: 0.8, changeFrequency: "monthly" },
  { path: "/platform/vulnerability-management", priority: 0.8, changeFrequency: "monthly" },

  { path: "/solutions", priority: 0.9, changeFrequency: "monthly" },
  { path: "/solutions/anomaly-detection", priority: 0.7, changeFrequency: "monthly" },
  { path: "/solutions/automation", priority: 0.7, changeFrequency: "monthly" },
  { path: "/solutions/compliance", priority: 0.7, changeFrequency: "monthly" },
  { path: "/solutions/maturity-risk-assessment", priority: 0.7, changeFrequency: "monthly" },
  { path: "/solutions/remediation", priority: 0.7, changeFrequency: "monthly" },
  { path: "/solutions/risk-operations", priority: 0.7, changeFrequency: "monthly" },
  { path: "/solutions/threat-protection", priority: 0.7, changeFrequency: "monthly" },

  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/services/auditing", priority: 0.7, changeFrequency: "monthly" },
  { path: "/services/consulting", priority: 0.7, changeFrequency: "monthly" },
  { path: "/services/incident-response", priority: 0.7, changeFrequency: "monthly" },
  { path: "/services/managed-services", priority: 0.7, changeFrequency: "monthly" },
  { path: "/services/soc", priority: 0.7, changeFrequency: "monthly" },
  { path: "/services/vapt", priority: 0.7, changeFrequency: "monthly" },
  { path: "/services/vciso", priority: 0.7, changeFrequency: "monthly" },

  { path: "/customers", priority: 0.8, changeFrequency: "monthly" },
  { path: "/customers/enterprise", priority: 0.7, changeFrequency: "monthly" },
  { path: "/customers/government", priority: 0.7, changeFrequency: "monthly" },
  { path: "/customers/medium-business", priority: 0.7, changeFrequency: "monthly" },
  { path: "/customers/small-business", priority: 0.7, changeFrequency: "monthly" },

  { path: "/compliance-frameworks", priority: 0.8, changeFrequency: "monthly" },
  { path: "/partners", priority: 0.7, changeFrequency: "monthly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "monthly" },

  { path: "/resources", priority: 0.7, changeFrequency: "weekly" },
  { path: "/resources/ai-security-hub", priority: 0.7, changeFrequency: "monthly" },
  { path: "/resources/blogs", priority: 0.8, changeFrequency: "weekly" },
  { path: "/resources/customer-stories", priority: 0.7, changeFrequency: "monthly" },
  { path: "/resources/global-threat-report", priority: 0.7, changeFrequency: "monthly" },
  { path: "/resources/security-advisories", priority: 0.7, changeFrequency: "weekly" },
  { path: "/resources/security-alerts", priority: 0.7, changeFrequency: "weekly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const blogEntries: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${SITE_URL}/resources/blogs/${article.slug}`,
    lastModified: article.updatedAt
      ? new Date(article.updatedAt)
      : article.publishedAt
        ? new Date(article.publishedAt)
        : now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...blogEntries];
}

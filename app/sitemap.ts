import { MetadataRoute } from "next";
import { products } from "@/lib/data/products";
import { categories } from "@/config/site";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/shop`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/faq`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/auth/login`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/auth/register`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    // Policy pages
    { url: `${baseUrl}/policies/shipping`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/policies/returns`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/policies/refund`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/policies/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/policies/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/policies/warranty`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/policies/cookie`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/policies/prop65`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/policies/accessibility`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${baseUrl}/shop/${cat.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/product/${product.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...categoryPages, ...productPages];
}

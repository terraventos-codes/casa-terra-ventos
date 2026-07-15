import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { getPillars, getPosts } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    entries.push({ url: `${SITE_URL}/${locale}`, changeFrequency: "weekly", priority: 1 });
    entries.push({ url: `${SITE_URL}/${locale}/faq`, changeFrequency: "monthly", priority: 0.6 });
    entries.push({ url: `${SITE_URL}/${locale}/blog`, changeFrequency: "weekly", priority: 0.7 });

    for (const pillar of getPillars(locale)) {
      entries.push({ url: `${SITE_URL}/${locale}/${pillar.slug}`, changeFrequency: "monthly", priority: 0.8 });
    }
    for (const post of getPosts(locale)) {
      entries.push({ url: `${SITE_URL}/${locale}/blog/${post.slug}`, changeFrequency: "monthly", priority: 0.6 });
    }
  }

  return entries;
}

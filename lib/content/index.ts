import type { Locale } from "@/lib/i18n";
import * as pt from "./pt";
import * as en from "./en";
import * as es from "./es";

export type { Pillar, Post, FaqItem, RelatedLink, ContentSection, PillarSlug } from "./types";

const byLocale = { pt, en, es };

export function getPillars(locale: Locale) {
  return byLocale[locale].pillars;
}

export function getPillar(locale: Locale, slug: string) {
  return byLocale[locale].pillars.find((p) => p.slug === slug);
}

export function getPosts(locale: Locale) {
  return byLocale[locale].posts;
}

export function getPost(locale: Locale, slug: string) {
  return byLocale[locale].posts.find((p) => p.slug === slug);
}

export function getFaq(locale: Locale) {
  return byLocale[locale].faq;
}

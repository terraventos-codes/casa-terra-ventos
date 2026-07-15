export type ContentSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export type RelatedLink = {
  type: "pillar" | "post";
  slug: string;
  label: string;
};

export type PillarSlug = "prea" | "kitesurf";

export type Pillar = {
  slug: PillarSlug;
  crumb: string;
  h1: string;
  sub: string;
  heroImage: number;
  heroImageUrl?: string;
  sections: ContentSection[];
  related: RelatedLink[];
};

export type Post = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: number;
  date: string;
  sections: ContentSection[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

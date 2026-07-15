import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, getDictionary, locales } from "@/lib/i18n";
import { getPost, getPosts } from "@/lib/content";
import { PostArticle } from "@/components/content/PostArticle";

export function generateStaticParams() {
  return locales.flatMap((locale) => getPosts(locale).map((post) => ({ locale, slug: post.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return {};
  const post = getPost(rawLocale, slug);
  if (!post) return {};
  const languages = Object.fromEntries(locales.map((l) => [l, `/${l}/blog/${slug}`]));
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/${rawLocale}/blog/${slug}`, languages },
    openGraph: { type: "article", title: post.title, description: post.excerpt },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: rawLocale, slug } = await params;
  if (!isLocale(rawLocale)) return null;
  const dict = await getDictionary(rawLocale);
  const post = getPost(rawLocale, slug);
  if (!post) notFound();
  const related = getPosts(rawLocale)
    .filter((p) => p.slug !== slug)
    .slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: "Terra Ventos" },
  };

  return (
    <div className="mx-auto max-w-[1180px] px-8 max-[640px]:px-5">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PostArticle locale={rawLocale} dict={dict} post={post} related={related} />
    </div>
  );
}

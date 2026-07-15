import type { Metadata } from "next";
import { isLocale, getDictionary, locales } from "@/lib/i18n";
import { getPosts } from "@/lib/content";
import { Breadcrumb } from "@/components/content/Breadcrumb";
import { PostCard } from "@/components/content/PostCard";

async function getExternalPosts() {
  try {
    const res = await fetch("https://blog.terraventos.com/feed", { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = xml.split("<item>").slice(1);
    const posts = [];
    for (const item of items) {
      const titleMatch = item.match(/<title>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?<\/title>/);
      const linkMatch = item.match(/<link>(.*?)<\/link>/);
      if (titleMatch && linkMatch) {
        const title = titleMatch[1];
        if (title.toLowerCase().includes("preá") || title.toLowerCase().includes("prea")) {
          posts.push({ title, link: linkMatch[1] });
        }
      }
    }
    return posts.slice(0, 4);
  } catch (e) {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const dict = await getDictionary(rawLocale);
  const languages = Object.fromEntries(locales.map((l) => [l, `/${l}/blog`]));
  return {
    title: dict.blog.heroTitle,
    description: dict.blog.heroSubtitle,
    alternates: { canonical: `/${rawLocale}/blog`, languages },
  };
}

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return null;
  const dict = await getDictionary(rawLocale);
  const posts = getPosts(rawLocale);
  const externalPosts = await getExternalPosts();

  return (
    <div className="mx-auto max-w-[1180px] px-8 max-[640px]:px-5">
      <div className="pt-12 pb-[30px]">
        <Breadcrumb
          items={[{ label: dict.breadcrumbHome, href: `/${rawLocale}` }, { label: dict.blog.breadcrumb }]}
        />
        <h1 className="text-[clamp(2rem,4.6vw,3.2rem)]">{dict.blog.heroTitle}</h1>
        <p className="mt-3 max-w-[52ch] text-[1.15rem] text-ink-soft">{dict.blog.heroSubtitle}</p>
      </div>
      <div className="grid grid-cols-3 gap-[22px] pb-5 max-[980px]:grid-cols-2 max-[640px]:grid-cols-1">
        {posts.map((post) => (
          <PostCard key={post.slug} locale={rawLocale} post={post} />
        ))}
      </div>

      {externalPosts.length > 0 && (
        <div className="mt-10 mb-16 border-t border-line pt-10">
          <span className="mb-2 block text-[0.72rem] font-extrabold tracking-[0.1em] text-sand uppercase">
            Terra Ventos News
          </span>
          <h2 className="mb-6 text-[1.6rem]">Mercado e Investimento no Preá</h2>
          <div className="grid grid-cols-2 gap-4 max-[640px]:grid-cols-1">
            {externalPosts.map((ep) => (
              <a
                key={ep.link}
                href={ep.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-xl border border-line bg-card p-5 shadow-soft transition-all hover:-translate-y-1 hover:border-sand hover:shadow-card"
              >
                <span className="font-bold text-ink group-hover:text-sand">{ep.title}</span>
                <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-sand-soft text-sand transition-colors group-hover:bg-sand group-hover:text-white">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

import Image from "next/image";
import { photoUrl } from "@/lib/photos";
import { Breadcrumb } from "./Breadcrumb";
import { Prose } from "./Prose";
import { PostCard } from "./PostCard";
import { Pill } from "@/components/Pill";
import type { Post } from "@/lib/content";
import type { Locale, Dictionary } from "@/lib/i18n";

export function PostArticle({
  locale,
  dict,
  post,
  related,
}: {
  locale: Locale;
  dict: Dictionary;
  post: Post;
  related: Post[];
}) {
  return (
    <div className="mx-auto max-w-[760px]">
      <div className="mt-10">
        <Breadcrumb
          items={[
            { label: dict.breadcrumbHome, href: `/${locale}` },
            { label: dict.blog.breadcrumb, href: `/${locale}/blog` },
            { label: post.title },
          ]}
        />
      </div>
      <span className="text-[0.72rem] font-extrabold tracking-[0.1em] text-sand uppercase">{post.category}</span>
      <h1 className="my-3 text-[clamp(2rem,4.6vw,3rem)] leading-[1.08]">{post.title}</h1>
      <div className="mb-6 text-[0.9rem] font-semibold text-ink-soft">{post.date} · Terra Ventos</div>
      <div className="relative mb-[30px] h-[380px] overflow-hidden rounded-lg bg-sand-soft">
        <Image src={photoUrl(post.image, 1200)} alt={post.title} fill sizes="760px" className="object-cover" priority />
      </div>

      <Prose sections={post.sections} />

      <div className="my-9 flex items-center gap-5 rounded-md border border-line bg-card p-6 shadow-soft max-[640px]:flex-col max-[640px]:text-center">
        <div className="relative h-20 w-[120px] flex-none overflow-hidden rounded-xl bg-sand-soft">
          <Image src={photoUrl(0, 720)} alt={dict.blog.ctaTitle} fill sizes="120px" className="object-cover" />
        </div>
        <div>
          <h4 className="mb-1 text-[1.1rem]">{dict.blog.ctaTitle}</h4>
          <p className="text-[0.86rem] text-ink-soft">{dict.blog.ctaText}</p>
        </div>
        <Pill href={`/${locale}`} variant="line" dot className="ml-auto flex-none max-[640px]:ml-0">
          {dict.blog.ctaButton}
        </Pill>
      </div>

      {related.length > 0 && (
        <div className="mt-9 border-t border-line pt-[26px]">
          <h4 className="mb-4 text-[0.7rem] tracking-[0.14em] text-ink-soft uppercase">{dict.blog.readAlso}</h4>
          <div className="grid grid-cols-2 gap-4 max-[640px]:grid-cols-1">
            {related.map((p) => (
              <PostCard key={p.slug} locale={locale} post={p} compact />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

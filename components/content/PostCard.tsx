import Image from "next/image";
import Link from "next/link";
import { photoUrl } from "@/lib/photos";
import { cn } from "@/lib/ui";
import type { Post } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

export function PostCard({ locale, post, compact }: { locale: Locale; post: Post; compact?: boolean }) {
  return (
    <Link
      href={`/${locale}/blog/${post.slug}`}
      className="group block overflow-hidden rounded-md border border-line bg-card shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-card"
    >
      <div className={cn("relative bg-sand-soft", compact ? "h-[130px]" : "h-[180px]")}>
        <Image src={photoUrl(post.image, 720)} alt={post.title} fill sizes="360px" className="object-cover" />
      </div>
      <div className="p-5">
        <span className="text-[0.66rem] font-extrabold tracking-[0.1em] text-sand uppercase">{post.category}</span>
        <h3 className={cn("mt-2 mb-2 leading-tight", compact ? "text-[1.05rem]" : "text-[1.15rem]")}>
          {post.title}
        </h3>
        {!compact && <p className="text-[0.9rem] text-ink-soft">{post.excerpt}</p>}
        {!compact && <div className="mt-3 text-[0.76rem] font-semibold text-ink-soft">{post.date}</div>}
      </div>
    </Link>
  );
}

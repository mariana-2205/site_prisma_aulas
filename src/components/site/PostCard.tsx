import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { formatPostDate, type Post } from "@/lib/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-shadow hover:shadow-soft">
      <Link to="/blog/$slug" params={{ slug: post.slug }} className="block overflow-hidden" tabIndex={-1} aria-hidden="true">
        <img
          src={post.cover}
          alt=""
          loading="lazy"
          width={1536}
          height={1024}
          className="aspect-[3/2] w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readingMinutes} min de leitura
        </p>
        <h3 className="text-xl font-bold">
          <Link to="/blog/$slug" params={{ slug: post.slug }} className="hover:text-primary">
            {post.title}
          </Link>
        </h3>
        <p className="text-muted-foreground">{post.excerpt}</p>
        <Link
          to="/blog/$slug"
          params={{ slug: post.slug }}
          className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-bold text-primary"
          aria-label={`Ler: ${post.title}`}
        >
          Ler artigo <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

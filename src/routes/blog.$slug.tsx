import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { PrismaMark } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { formatPostDate, getPost } from "@/lib/posts";
import { site } from "@/lib/site";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) {
      return { meta: [{ title: "Artigo não encontrado | Prisma Aulas" }, { name: "robots", content: "noindex" }] };
    }
    return {
      meta: [
        { title: `${post.title} | Prisma Aulas` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="container-site py-24 text-center">
      <h1 className="text-4xl font-extrabold">Artigo não encontrado</h1>
      <p className="mt-3 text-muted-foreground">Este texto não existe ou foi removido.</p>
      <Button asChild variant="hot" className="mt-6 rounded-full">
        <Link to="/blog">Ver todos os artigos</Link>
      </Button>
    </div>
  ),
  errorComponent: () => (
    <div className="container-site py-24 text-center">
      <h1 className="text-4xl font-extrabold">Não foi possível abrir o artigo</h1>
      <Button asChild variant="hot" className="mt-6 rounded-full">
        <Link to="/blog">Voltar ao blog</Link>
      </Button>
    </div>
  ),
  component: PostPage,
});

function PostPage() {
  const { post } = Route.useLoaderData();
  return (
    <article className="container-site max-w-3xl py-14">
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-primary">
        <ArrowLeft className="size-4" aria-hidden="true" /> Voltar ao blog
      </Link>
      <h1 className="mt-6 text-4xl font-extrabold sm:text-5xl">{post.title}</h1>
      <p className="mt-4 text-sm font-semibold text-muted-foreground">
        <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readingMinutes} min de leitura · por{" "}
        <Link to="/autor" className="text-primary underline-offset-4 hover:underline">
          {site.teacher}
        </Link>
      </p>
      <img
        src={post.cover}
        alt={post.coverAlt}
        width={1536}
        height={1024}
        fetchPriority="high"
        className="mt-8 aspect-[3/2] w-full rounded-3xl object-cover"
      />
      <div className="mt-10 grid gap-5 text-lg leading-relaxed text-foreground/85">
        {post.body.map((block, i) => (
          <div key={i} className="grid gap-3">
            {block.heading && <h2 className="mt-4 text-2xl font-bold text-foreground">{block.heading}</h2>}
            <p>{block.text}</p>
          </div>
        ))}
      </div>
      <aside className="mt-14 flex flex-wrap items-center gap-5 rounded-3xl bg-secondary p-7">
        <PrismaMark className="size-14 shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="text-sm text-muted-foreground">Escrito por</p>
          <p className="font-display text-xl font-bold">{site.teacher}</p>
        </div>
        <Button asChild variant="outline" className="rounded-full">
          <Link to="/autor">Página do autor</Link>
        </Button>
      </aside>
    </article>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";

import { PostCard } from "@/components/site/PostCard";
import { PageHero } from "@/components/site/Section";
import { periodKey, periodLabel, postPeriods, posts } from "@/lib/posts";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/blog/")({
  validateSearch: (s: Record<string, unknown>): { periodo?: string } => {
    const p = s["periodo"];
    return typeof p === "string" && /^\d{4}-\d{2}$/.test(p) ? { periodo: p } : {};
  },
  head: () => ({
    meta: [
      { title: "Blog | Prisma Aulas" },
      { name: "description", content: "Artigos sobre como estudar matemática e física, rotina de estudos e aulas online." },
      { property: "og:title", content: "Blog | Prisma Aulas" },
      { property: "og:description", content: "Dicas de estudo, matemática e física com o professor Henrique Valença." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogPage,
});

const chip =
  "rounded-full border px-4 py-2 text-sm font-bold transition-colors border-border hover:border-primary hover:text-primary";
const chipActive = "border-transparent bg-ink text-ink-foreground hover:text-ink-foreground";

function BlogPage() {
  const { periodo } = Route.useSearch();
  const periods = postPeriods();
  const selected = periodo && periods.includes(periodo) ? periodo : undefined;
  const list = selected ? posts.filter((p) => periodKey(p.date) === selected) : posts;

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Para estudar melhor."
        text="Textos curtos sobre matemática, física e rotina de estudos, escritos pelo professor Henrique."
      />
      <section className="container-site py-16">
        <nav aria-label="Filtrar por data de publicação" className="flex flex-wrap items-center gap-2">
          <span className="mr-2 text-sm font-semibold text-muted-foreground">Publicado em:</span>
          <Link to="/blog" search={{}} className={cn(chip, !selected && chipActive)}>
            Todos
          </Link>
          {periods.map((key) => (
            <Link key={key} to="/blog" search={{ periodo: key }} className={cn(chip, selected === key && chipActive)}>
              {periodLabel(key)}
            </Link>
          ))}
        </nav>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {list.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </>
  );
}

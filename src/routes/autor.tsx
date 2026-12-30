import { createFileRoute, Link } from "@tanstack/react-router";

import { PostCard } from "@/components/site/PostCard";
import { Eyebrow } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";

export const Route = createFileRoute("/autor")({
  head: () => ({
    meta: [
      { title: "Henrique Valença, autor | Prisma Aulas" },
      { name: "description", content: "Conheça Henrique Valença, professor de matemática e física e autor do blog da Prisma Aulas." },
      { property: "og:title", content: "Henrique Valença | Prisma Aulas" },
      { property: "og:description", content: "Professor de matemática e física e autor do blog da Prisma Aulas." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AutorPage,
});

function AutorPage() {
  return (
    <>
      <section className="bg-cream">
        <div className="container-site grid items-center gap-10 py-16 md:grid-cols-[18rem_1fr]">
          <img
            src="/images/professor-retrato.jpg"
            alt="Professor Henrique Valença sorrindo à mesa, com o notebook e uma caneca"
            width={554}
            height={554}
            fetchPriority="high"
            className="aspect-[4/5] w-full max-w-72 rounded-[2rem] object-cover shadow-pop"
          />
          <div>
            <Eyebrow>Autor</Eyebrow>
            <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">{site.teacher}</h1>
            <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
              Professor de matemática e física e fundador da Prisma Aulas. Escreve sobre como estudar exatas com menos
              decoreba e mais entendimento, a partir do que vê todos os dias nas aulas.
            </p>
            <Button asChild variant="hot" size="lg" className="mt-7 rounded-full">
              <Link to="/agendamento" hash="horarios">
                Agendar aula experimental
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="container-site py-16">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Artigos do Henrique</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </>
  );
}

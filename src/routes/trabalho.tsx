import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { FlipCard } from "@/components/site/FlipCard";
import { Eyebrow, PageHero } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { cases, method } from "@/lib/site";

export const Route = createFileRoute("/trabalho")({
  head: () => ({
    meta: [
      { title: "Trabalho e cases de sucesso | Prisma Aulas" },
      {
        name: "description",
        content: "Veja resultados de alunos da Prisma Aulas e entenda o método das aulas de matemática e física.",
      },
      { property: "og:title", content: "Trabalho e cases de sucesso | Prisma Aulas" },
      { property: "og:description", content: "Resultados de alunos e o método das aulas do professor Henrique Valença." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TrabalhoPage,
});

function CaseCard({ item }: { item: (typeof cases)[number] }) {
  const isLong = item.before.length > 6 || item.after.length > 6;
  return (
    <FlipCard
      label={`Case de ${item.name}, ${item.subject}`}
      className="h-80"
      frontClassName="border border-border bg-card p-6"
      backClassName="justify-between gap-4 p-6"
      front={
        <div>
          <p className="text-sm font-bold tracking-wide text-primary uppercase">{item.subject}</p>
          <p className="mt-3 font-display text-4xl font-extrabold">{item.name}</p>
          <p className="mt-1 text-muted-foreground">{item.grade}</p>
        </div>
      }
      back={
        <>
          {isLong ? (
            <div className="grid gap-2.5">
              <div className="min-w-0 rounded-2xl bg-ink-foreground/12 px-4 py-2.5">
                <p className="text-[11px] font-bold tracking-wider uppercase opacity-80">Antes</p>
                <p className="font-display text-lg leading-tight font-extrabold break-words">{item.before}</p>
              </div>
              <div className="min-w-0 rounded-2xl bg-ink-foreground/12 px-4 py-2.5">
                <p className="text-[11px] font-bold tracking-wider text-brand-yellow uppercase">Depois</p>
                <p className="font-display text-lg leading-tight font-extrabold break-words">{item.after}</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div className="min-w-0 rounded-2xl bg-ink-foreground/12 px-3 py-3">
                <p className="text-[11px] font-bold tracking-wider uppercase opacity-80">Antes</p>
                <p className="font-display text-2xl leading-tight font-extrabold tabular-nums">{item.before}</p>
              </div>
              <div className="min-w-0 rounded-2xl bg-ink-foreground/12 px-3 py-3">
                <p className="text-[11px] font-bold tracking-wider text-brand-yellow uppercase">Depois</p>
                <p className="font-display text-2xl leading-tight font-extrabold tabular-nums">{item.after}</p>
              </div>
            </div>
          )}
          <p className="text-sm leading-relaxed font-medium">{item.story}</p>
        </>
      }
    />
  );
}

function TrabalhoPage() {
  return (
    <>
      <PageHero
        eyebrow="Trabalho"
        title="Resultados que aparecem no boletim."
        text="Cada aluno chega com uma história diferente. Aqui estão alguns caminhos percorridos e o método por trás deles."
      />

      <section className="container-site py-20">
        <Eyebrow>Cases de sucesso</Eyebrow>
        <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">Vire o cartão e veja a virada.</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {cases.map((item) => (
            <CaseCard key={item.name} item={item} />
          ))}
        </div>
      </section>

      <section className="bg-secondary py-20">
        <div className="container-site">
          <Eyebrow>Como eu trabalho</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-4xl font-extrabold sm:text-5xl">Do diagnóstico ao resultado, em quatro passos.</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {method.map((step, i) => (
              <li key={step.title} className="rounded-3xl bg-card p-7 shadow-soft">
                <span className="font-display text-5xl font-extrabold text-prisma">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
          <Button asChild variant="hot" size="lg" className="mt-10 h-12 rounded-full px-7 text-base">
            <Link to="/agendamento" hash="horarios">
              Agendar aula experimental <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}

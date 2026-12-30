import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Atom, BookOpenCheck, Check, Compass, Eye, HeartHandshake, Sigma, type LucideIcon } from "lucide-react";

import { Counter } from "@/components/site/Counter";
import { FlipCard } from "@/components/site/FlipCard";
import { PostCard } from "@/components/site/PostCard";
import { Eyebrow } from "@/components/site/Section";
import { Testimonials } from "@/components/site/Testimonials";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { posts } from "@/lib/posts";
import { counters, faqs, mvv, services, site } from "@/lib/site";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Prisma Aulas | Matemática, física e acompanhamento escolar" },
      {
        name: "description",
        content:
          "Aulas de matemática, física e acompanhamento escolar com o professor Henrique Valença. Agende sua aula experimental.",
      },
      { property: "og:title", content: "Prisma Aulas | Matemática, física e acompanhamento escolar" },
      {
        property: "og:description",
        content: "Conheça o professor Henrique Valença e agende uma aula experimental de matemática ou física.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const serviceIcons = [Sigma, Atom, BookOpenCheck] as const;
const mvvIcons = [Compass, Eye, HeartHandshake] as const;

const history = [
  { year: "2018", text: "Professor de matemática e física da rede pública, dava aula no Colégio Militar Tiradentes II, no Maranhão." },
  { year: "2020", text: "Com a pandemia, decidiu migrar para o online, com aulas particulares." },
  { year: "2022", text: "Nasce a Prisma Aulas, com estúdio próprio para as aulas a distância." },
  { year: "Hoje", text: "Matemática, física e acompanhamento escolar para alunos de várias cidades." },
] as const;

function MvvCard({ title, text, Icon }: { title: string; text: string; Icon: LucideIcon }) {
  return (
    <FlipCard
      label={title}
      className="h-72"
      frontClassName="border border-ink-foreground/15 bg-ink-foreground/5"
      backClassName="justify-center gap-3"
      front={
        <div>
          <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-hot">
            <Icon className="size-7" aria-hidden="true" />
          </span>
          <h3 className="mt-6 text-3xl font-extrabold">{title}</h3>
        </div>
      }
      back={
        <>
          <p className="text-sm font-bold tracking-wide uppercase">{title}</p>
          <p className="font-display text-xl leading-snug font-semibold">{text}</p>
        </>
      }
    />
  );
}

function ServiceCard({
  index,
  title,
  text,
  topics,
  Icon,
}: {
  index: number;
  title: string;
  text: string;
  topics: readonly string[];
  Icon: LucideIcon;
}) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <FlipCard
      label={title}
      className="h-[23rem] md:h-[26rem] lg:h-[23rem]"
      frontClassName="border border-border bg-card p-7 shadow-soft"
      backClassName="justify-between gap-4 p-7 shadow-pop"
      front={
        <>
          <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-prisma" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -bottom-12 size-44 bg-prisma opacity-15 [clip-path:polygon(50%_0,100%_100%,0_100%)]"
          />
          <div className="relative z-10 flex flex-col">
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-hot text-primary-foreground shadow-soft">
                <Icon className="size-7" aria-hidden="true" />
              </span>
              <span className="font-display text-5xl leading-none font-extrabold text-primary/15 tabular-nums">
                {num}
              </span>
            </div>
            <h3 className="mt-6 text-2xl font-extrabold tracking-tight lg:text-[1.75rem]">{title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {topics.map((t) => (
                <li
                  key={t}
                  className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <span aria-hidden="true" className="relative z-10 mt-auto mb-3 h-px w-full bg-border" />
        </>
      }
      back={
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-14 size-48 bg-ink-foreground/10 [clip-path:polygon(50%_0,100%_100%,0_100%)]"
          />
          <div className="relative z-10">
            <p className="text-xs font-extrabold tracking-[0.18em] text-brand-yellow uppercase">
              {num} · {title}
            </p>
            <p className="mt-3 text-base leading-relaxed text-primary-foreground/95 md:text-sm lg:text-base">{text}</p>
          </div>
          <ul className="relative z-10 grid gap-2 text-sm font-semibold">
            {topics.map((t) => (
              <li key={t} className="inline-flex items-center gap-2.5 rounded-xl bg-ink-foreground/12 px-3 py-2">
                <Check className="size-4 shrink-0 text-brand-yellow" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </>
      }
    />
  );
}

function Index() {
  return (
    <>
      {/* Abertura */}
      <section className="relative overflow-hidden bg-cream">
        <div
          aria-hidden="true"
          className="absolute -bottom-40 -left-32 size-[30rem] -rotate-12 bg-prisma opacity-25 [clip-path:polygon(50%_0,100%_100%,0_100%)]"
        />
        <div className="container-site relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="animate-rise">
            <Eyebrow>{site.tagline}</Eyebrow>
            <h1 className="mt-5 text-5xl leading-[1.02] font-extrabold sm:text-6xl lg:text-7xl">
              Exatas que <span className="text-prisma">finalmente</span> fazem sentido.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground">
              Com o professor {site.teacher}, cada conteúdo é decomposto em partes simples, como a luz em um prisma. O
              aluno entende, pratica e ganha confiança.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hot" size="lg" className="h-12 rounded-full px-7 text-base">
                <Link to="/agendamento" hash="horarios">
                  Agendar aula experimental <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 rounded-full px-7 text-base">
                <Link to="/trabalho">Ver cases de sucesso</Link>
              </Button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-foreground/80">
              {["Aulas online ao vivo", "Plano sob medida", "Retorno para a família"].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <Check className="size-4 text-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div aria-hidden="true" className="absolute -top-5 -right-5 h-full w-full rounded-[2.5rem] bg-hot" />
            <img
              src="/images/professor-retrato.jpg"
              alt="Professor Henrique Valença sorrindo à mesa, com o notebook e uma caneca"
              width={554}
              height={554}
              fetchPriority="high"
              className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-pop"
            />
            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-ink px-5 py-4 text-ink-foreground shadow-soft sm:-left-8">
              <p className="font-display text-3xl font-extrabold text-brand-orange">+320</p>
              <p className="text-sm">alunos atendidos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contadores */}
      <section aria-label="Números da Prisma Aulas" className="bg-hot text-primary-foreground">
        <dl className="container-site grid grid-cols-2 gap-8 py-12 lg:grid-cols-4">
          {counters.map((c) => (
            <div key={c.label} className="flex flex-col-reverse gap-1 text-center">
              <dt className="text-sm font-semibold tracking-wide uppercase">{c.label}</dt>
              <dd className="font-display text-4xl font-extrabold sm:text-5xl">
                <Counter value={c.value} prefix={c.prefix} suffix={c.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Quem eu sou e história */}
      <section className="container-site grid gap-12 py-20 lg:grid-cols-2">
        <div>
          <Eyebrow>Quem eu sou</Eyebrow>
          <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">Prazer, sou o Henrique.</h2>
          <div className="mt-6 grid gap-4 text-lg text-muted-foreground">
            <p>
              Sou professor de matemática e física e criei a Prisma Aulas para ensinar do jeito que eu gostaria de ter
              aprendido: sem pressa, sem decoreba e com espaço para perguntar.
            </p>
            <p>
              Do meu estúdio, dou aulas ao vivo para alunos do ensino fundamental, médio e pré-vestibular, e acompanho
              de perto a rotina de estudos de cada um.
            </p>
          </div>
          <Button asChild variant="link" className="mt-4 h-auto p-0 text-base font-bold">
            <Link to="/autor">
              Conhecer mais sobre o Henrique <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div>
          <Eyebrow>História</Eyebrow>
          <ol className="mt-6 grid gap-0">
            {history.map((h) => (
              <li key={h.year} className="grid grid-cols-[5rem_1fr] gap-4 border-l-2 border-brand-orange py-4 pl-6">
                <span className="font-display text-2xl font-extrabold text-primary">{h.year}</span>
                <span className="text-foreground/85">{h.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Missão, visão e valores */}
      <section className="bg-ink py-20 text-ink-foreground">
        <div className="container-site">
          <Eyebrow className="text-brand-orange">No que acreditamos</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-4xl font-extrabold sm:text-5xl">Missão, visão e valores</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {mvv.map((item, i) => (
              <MvvCard key={item.title} title={item.title} text={item.text} Icon={mvvIcons[i] ?? Compass} />
            ))}
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="container-site py-20">
        <Eyebrow>Serviços</Eyebrow>
        <h2 className="mt-4 max-w-2xl text-4xl font-extrabold sm:text-5xl">Três frentes, um mesmo método.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard
              key={s.title}
              index={i}
              title={s.title}
              text={s.text}
              topics={s.topics}
              Icon={serviceIcons[i] ?? Sigma}
            />
          ))}
        </div>
      </section>

      {/* Comentários de alunos */}
      <section className="bg-secondary py-20">
        <div className="container-site">
          <div className="text-center">
            <Eyebrow>Quem estuda, recomenda</Eyebrow>
            <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">Alunos satisfeitos</h2>
          </div>
          <div className="mt-10">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="container-site py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Blog</Eyebrow>
            <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">Para estudar melhor</h2>
          </div>
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/blog">Ver todos os artigos</Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section className="bg-cream py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>Perguntas frequentes</Eyebrow>
            <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">Ficou com dúvida?</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Se a sua pergunta não estiver aqui, mande uma mensagem pela página de contato.
            </p>
          </div>
          <Accordion type="single" collapsible className="rounded-3xl bg-card px-6 shadow-soft">
            {faqs.map((f) => (
              <AccordionItem key={f.q} value={f.q}>
                <AccordionTrigger className="text-left text-lg font-bold">{f.q}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Chamada final */}
      <section className="container-site py-20">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-hot px-8 py-14 text-primary-foreground sm:px-14">
          <div
            aria-hidden="true"
            className="absolute -right-16 -bottom-24 size-80 bg-ink-foreground/15 [clip-path:polygon(50%_0,100%_100%,0_100%)]"
          />
          <h2 className="relative max-w-2xl text-4xl font-extrabold sm:text-5xl">Vamos marcar a primeira aula?</h2>
          <p className="relative mt-4 max-w-xl text-lg">
            Escolha um horário para a aula experimental e conheça o método da Prisma na prática.
          </p>
          <Button asChild size="lg" className="relative mt-8 h-12 rounded-full bg-ink px-7 text-base text-ink-foreground hover:bg-ink/90">
            <Link to="/agendamento" hash="horarios">
              Agendar aula experimental <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}

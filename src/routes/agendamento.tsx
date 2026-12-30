import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, CalendarClock, Mail } from "lucide-react";
import { useState } from "react";

import { BrandIcon } from "@/components/site/BrandIcon";
import { RequestForm } from "@/components/site/RequestForm";
import { Eyebrow, PageHero } from "@/components/site/Section";
import { books, site, weekSlots, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/agendamento")({
  head: () => ({
    meta: [
      { title: "Agendamento e contato | Prisma Aulas" },
      {
        name: "description",
        content: "Veja os horários das aulas online, agende sua aula experimental, alugue um livro ou envie uma mensagem.",
      },
      { property: "og:title", content: "Agendamento e contato | Prisma Aulas" },
      { property: "og:description", content: "Horários de aulas online, aluguel de livros e contato com a Prisma Aulas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AgendamentoPage,
});

function AgendamentoPage() {
  const [slot, setSlot] = useState<string | null>(null);
  const [book, setBook] = useState<string | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Agendamento e contato"
        title="Escolha um horário e comece."
        text="Marque sua aula experimental online, alugue um livro da nossa estante ou mande uma mensagem."
      />

      {/* Horários das aulas online */}
      <section id="horarios" className="container-site scroll-mt-40 py-20">
        <Eyebrow>
          <CalendarClock className="size-4" aria-hidden="true" /> Aulas online
        </Eyebrow>
        <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">Horários disponíveis</h2>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Selecione um horário da semana e envie o pedido. A confirmação chega por e-mail.
        </p>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {weekSlots.map((d) => (
              <div key={d.day} className="rounded-3xl border border-border bg-card p-5">
                <h3 className="text-lg font-bold">{d.day}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {d.times.map((t) => {
                    const value = `${d.day}, ${t}`;
                    const active = slot === value;
                    return (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={active}
                        aria-label={`${d.day} às ${t}`}
                        onClick={() => setSlot(active ? null : value)}
                        className={cn(
                          "rounded-full border px-4 py-2 text-sm font-bold tabular-nums transition-colors",
                          active
                            ? "border-transparent bg-hot text-primary-foreground"
                            : "border-border hover:border-primary hover:text-primary",
                        )}
                      >
                        {t}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="rounded-3xl bg-secondary p-7">
            <h3 className="text-2xl font-bold">Agendar aula experimental</h3>
            <p className="mt-2 text-muted-foreground" aria-live="polite">
              {slot ? (
                <>
                  Horário escolhido: <strong className="text-foreground">{slot}</strong>
                </>
              ) : (
                "Nenhum horário escolhido ainda. Você também pode enviar sem horário e combinar depois."
              )}
            </p>
            <RequestForm
              key={`aula-${slot ?? "livre"}`}
              kind="aula_experimental"
              {...(slot ? { details: slot } : {})}
              submitLabel="Agendar aula experimental"
              successText="Recebemos seu pedido de aula experimental. A confirmação chega pelo e-mail informado."
              className="mt-5"
            />
          </div>
        </div>
      </section>

      {/* Aluguel de livros */}
      <section id="livros" className="scroll-mt-40 bg-ink py-20 text-ink-foreground">
        <div className="container-site">
          <Eyebrow className="text-brand-orange">
            <BookOpen className="size-4" aria-hidden="true" /> Estante
          </Eyebrow>
          <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">Alugar um livro</h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-foreground/75">
            Escolha um título e envie o pedido. A disponibilidade é confirmada por e-mail.
          </p>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <ul className="grid gap-4 sm:grid-cols-2">
              {books.map((b) => {
                const active = book === b.title;
                return (
                  <li key={b.title}>
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => setBook(active ? null : b.title)}
                      className={cn(
                        "flex h-full w-full flex-col gap-2 rounded-3xl border p-5 text-left transition-colors",
                        active
                          ? "border-transparent bg-hot text-primary-foreground"
                          : "border-ink-foreground/15 bg-ink-foreground/5 hover:border-brand-orange",
                      )}
                    >
                      <span className={cn("text-xs font-bold tracking-wide uppercase", !active && "text-brand-orange")}>
                        {b.area}
                      </span>
                      <span className="font-display text-lg leading-snug font-bold">{b.title}</span>
                      <span className={cn("text-sm", active ? "text-primary-foreground" : "text-ink-foreground/70")}>
                        {b.author}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="rounded-3xl bg-background p-7 text-foreground">
              <h3 className="text-2xl font-bold">Pedir aluguel</h3>
              <p className="mt-2 text-muted-foreground" aria-live="polite">
                {book ? (
                  <>
                    Livro escolhido: <strong className="text-foreground">{book}</strong>
                  </>
                ) : (
                  "Escolha um livro ao lado para continuar."
                )}
              </p>
              {book && (
                <RequestForm
                  key={`livro-${book}`}
                  kind="aluguel_livro"
                  details={book}
                  submitLabel="Pedir aluguel do livro"
                  successText="Recebemos seu pedido de aluguel. A confirmação chega pelo e-mail informado."
                  className="mt-5"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="container-site scroll-mt-40 py-20">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>Contato</Eyebrow>
            <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">Fale com o Henrique</h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Dúvidas sobre as aulas, o acompanhamento escolar ou os livros? Escreva para a Prisma.
            </p>
            <ul className="mt-8 grid gap-4">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-border p-4 transition-colors hover:border-primary"
                >
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <Mail className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted-foreground">E-mail</span>
                    <span className="block truncate font-bold">{site.email}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-border p-4 transition-colors hover:border-primary"
                >
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                    <BrandIcon name="whatsapp" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted-foreground">WhatsApp</span>
                    <span className="block truncate font-bold">{site.whatsappLabel}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
          <div className="rounded-3xl border border-border bg-card p-7 shadow-soft">
            <h3 className="text-2xl font-bold">Envie uma mensagem</h3>
            <RequestForm kind="contato" className="mt-5" />
          </div>
        </div>
      </section>
    </>
  );
}

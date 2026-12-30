import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { BookOpen, CalendarClock, LogOut } from "lucide-react";
import type { ReactNode } from "react";

import { Eyebrow } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/area-do-aluno")({
  head: () => ({
    meta: [
      { title: "Área do aluno | Prisma Aulas" },
      { name: "description", content: "Suas aulas agendadas e seus livros alugados na Prisma Aulas." },
      { property: "og:title", content: "Área do aluno | Prisma Aulas" },
      { property: "og:description", content: "Suas aulas agendadas e seus livros alugados." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AreaDoAluno,
});

const dateFormatter = new Intl.DateTimeFormat("pt-BR", { dateStyle: "long" });

function AreaDoAluno() {
  const { userEmail } = Route.useRouteContext();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  // As regras de acesso do banco devolvem só os pedidos feitos com o e-mail desta conta.
  const { data, isPending, isError } = useQuery({
    queryKey: ["meus-pedidos", userEmail],
    queryFn: async () => {
      const { data: rows, error } = await supabase
        .from("contact_submissions")
        .select("id, created_at, kind, details, message")
        .in("kind", ["aula_experimental", "aluguel_livro"])
        .order("created_at", { ascending: false })
        .limit(200);
      if (error) throw error;
      return rows;
    },
  });

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    void navigate({ to: "/auth", replace: true });
  }

  const lessons = data?.filter((r) => r.kind === "aula_experimental") ?? [];
  const rentals = data?.filter((r) => r.kind === "aluguel_livro") ?? [];

  return (
    <section className="container-site py-14">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
        <div className="min-w-0">
          <Eyebrow>Área do aluno</Eyebrow>
          <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">Suas aulas e livros</h1>
          <p className="mt-2 truncate text-muted-foreground">Conectado como {userEmail}</p>
        </div>
        <Button variant="outline" className="rounded-full" onClick={handleSignOut}>
          <LogOut aria-hidden="true" /> Sair
        </Button>
      </div>

      {isError && (
        <p role="alert" className="mt-8 rounded-2xl bg-accent p-4 font-medium text-accent-foreground">
          Não foi possível carregar seus pedidos agora. Atualize a página para tentar de novo.
        </p>
      )}

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <Panel
          icon={<CalendarClock className="size-5" aria-hidden="true" />}
          title="Aulas agendadas"
          loading={isPending}
          empty={
            <>
              Você ainda não agendou nenhuma aula.{" "}
              <Link to="/agendamento" hash="horarios" className="font-bold text-primary">
                Ver horários
              </Link>
            </>
          }
          items={lessons.map((r) => ({
            id: r.id,
            title: r.details ?? "Horário a combinar",
            sub: `Pedido em ${dateFormatter.format(new Date(r.created_at))}`,
          }))}
        />
        <Panel
          icon={<BookOpen className="size-5" aria-hidden="true" />}
          title="Livros alugados"
          loading={isPending}
          empty={
            <>
              Você ainda não pediu nenhum livro.{" "}
              <Link to="/agendamento" hash="livros" className="font-bold text-primary">
                Ver estante
              </Link>
            </>
          }
          items={rentals.map((r) => ({
            id: r.id,
            title: r.details ?? "Livro",
            sub: `Pedido em ${dateFormatter.format(new Date(r.created_at))}`,
          }))}
        />
      </div>
    </section>
  );
}

function Panel({
  icon,
  title,
  items,
  empty,
  loading,
}: {
  icon: ReactNode;
  title: string;
  items: { id: string; title: string; sub: string }[];
  empty: ReactNode;
  loading: boolean;
}) {
  return (
    <div className="rounded-3xl border border-border bg-card p-7">
      <h2 className="flex items-center gap-3 text-2xl font-bold">
        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-hot text-primary-foreground">{icon}</span>
        {title}
      </h2>
      {loading ? (
        <p className="mt-5 text-muted-foreground">Carregando...</p>
      ) : items.length === 0 ? (
        <p className="mt-5 text-muted-foreground">{empty}</p>
      ) : (
        <ul className="mt-5 grid gap-3">
          {items.map((item) => (
            <li key={item.id} className="rounded-2xl bg-secondary p-4">
              <p className="font-bold">{item.title}</p>
              <p className="text-sm text-muted-foreground">{item.sub}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

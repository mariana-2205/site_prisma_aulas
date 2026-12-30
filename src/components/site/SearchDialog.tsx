import { useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { posts } from "@/lib/posts";
import { cn } from "@/lib/utils";

const pages = [
  { to: "/", label: "Início", hint: "Quem é o Henrique, história e serviços" },
  { to: "/trabalho", label: "Trabalho", hint: "Cases de sucesso e método" },
  { to: "/agendamento", label: "Agendamento e contato", hint: "Horários, aluguel de livros e formulário" },
  { to: "/blog", label: "Blog", hint: "Dicas de estudo, matemática e física" },
  { to: "/autor", label: "Sobre o autor", hint: "Henrique Valença" },
  { to: "/area-do-aluno", label: "Área do aluno", hint: "Aulas agendadas e livros alugados" },
] as const;

export function SearchDialog({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "inline-flex h-10 items-center gap-2 rounded-full border border-border bg-muted px-4 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground",
          className,
        )}
      >
        <Search className="size-4" aria-hidden="true" />
        <span>Pesquisar no site</span>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="O que você procura?" />
        <CommandList>
          <CommandEmpty>Nada encontrado.</CommandEmpty>
          <CommandGroup heading="Páginas">
            {pages.map((p) => (
              <CommandItem
                key={p.to}
                value={`${p.label} ${p.hint}`}
                onSelect={() => {
                  setOpen(false);
                  void navigate({ to: p.to });
                }}
              >
                <span className="font-medium">{p.label}</span>
                <span className="ml-2 truncate text-xs text-muted-foreground">{p.hint}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Blog">
            {posts.map((post) => (
              <CommandItem
                key={post.slug}
                value={`${post.title} ${post.excerpt}`}
                onSelect={() => {
                  setOpen(false);
                  void navigate({ to: "/blog/$slug", params: { slug: post.slug } });
                }}
              >
                {post.title}
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}

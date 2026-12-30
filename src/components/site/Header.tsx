import { Link } from "@tanstack/react-router";
import { GraduationCap, Menu } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { navItems } from "@/lib/site";

import { Logo } from "./Logo";
import { SearchDialog } from "./SearchDialog";
import { SocialLinks } from "./SocialLinks";

const navLinkClass =
  "rounded-full px-4 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-accent hover:text-accent-foreground data-[status=active]:bg-ink data-[status=active]:text-ink-foreground";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="h-1 bg-prisma" />
      {/* Linha 1: pesquisa e área do aluno, logo ao centro, redes sociais à direita */}
      <div className="container-site grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3 lg:grid-cols-[1fr_auto_1fr]">
        <div className="hidden items-center gap-2 lg:flex">
          <SearchDialog />
        </div>
        <Link to="/" aria-label="Prisma Aulas, página inicial" className="justify-self-start lg:justify-self-center">
          <Logo />
        </Link>
        <div className="hidden items-center justify-end gap-3 lg:flex">
          <Link
            to="/area-do-aluno"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            <GraduationCap className="size-4" aria-hidden="true" />
            Área do aluno
          </Link>
          <SocialLinks />
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon-lg" className="rounded-full lg:hidden" aria-label="Abrir menu">
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex flex-col gap-6 p-6">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <Logo />
            <SearchDialog className="w-full" />
            <nav aria-label="Menu principal" className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  activeOptions={{ exact: item.to === "/" }}
                  className={`${navLinkClass} text-base`}
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/area-do-aluno" onClick={() => setOpen(false)} className={`${navLinkClass} text-base`}>
                Área do aluno
              </Link>
            </nav>
            <Button asChild variant="hot" size="lg" className="rounded-full">
              <Link to="/agendamento" hash="horarios" onClick={() => setOpen(false)}>
                Agendar aula experimental
              </Link>
            </Button>
            <SocialLinks />
          </SheetContent>
        </Sheet>
      </div>

      {/* Linha 2: menu embaixo da logo */}
      <div className="hidden border-t border-border lg:block">
        <div className="container-site flex items-center justify-center gap-2 py-2">
          <nav aria-label="Menu principal" className="flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.to} to={item.to} activeOptions={{ exact: item.to === "/" }} className={navLinkClass}>
                {item.label}
              </Link>
            ))}
          </nav>
          <Button asChild variant="hot" className="ml-3 rounded-full">
            <Link to="/agendamento" hash="horarios">
              Agendar aula experimental
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

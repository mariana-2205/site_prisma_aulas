import { Link } from "@tanstack/react-router";
import { Mail, MapPin } from "lucide-react";

import { navItems, site, whatsappUrl } from "@/lib/site";

import { BrandIcon } from "./BrandIcon";
import { Logo } from "./Logo";
import { RequestForm } from "./RequestForm";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="h-1.5 bg-prisma" />
      <div className="container-site grid gap-12 py-16 lg:grid-cols-[1.1fr_0.8fr_1.3fr]">
        <div className="flex flex-col gap-5">
          <Logo tone="light" />
          <p className="max-w-sm text-ink-foreground/75">
            Aulas de matemática, física e acompanhamento escolar com o professor {site.teacher}. Cada aluno aprende no
            seu ritmo, com método e clareza.
          </p>
          <ul className="grid gap-3 text-sm">
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-brand-orange" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="hover:text-brand-orange">
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <BrandIcon name="whatsapp" className="mt-0.5 size-4 shrink-0 text-brand-orange" />
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-brand-orange">
                {site.whatsappLabel}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-orange" aria-hidden="true" />
              <span>{site.address}</span>
            </li>
          </ul>
          <SocialLinks tone="light" />
        </div>

        <nav aria-label="Rodapé" className="flex flex-col gap-4">
          <h2 className="font-display text-lg font-bold">Navegue</h2>
          <ul className="grid gap-2.5 text-ink-foreground/80">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-brand-orange">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/autor" className="hover:text-brand-orange">
                Sobre o autor
              </Link>
            </li>
            <li>
              <Link to="/area-do-aluno" className="hover:text-brand-orange">
                Área do aluno
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex flex-col gap-4">
          <h2 className="font-display text-lg font-bold">Fale com a Prisma</h2>
          <RequestForm kind="contato" compact tone="dark" submitLabel="Enviar" />
        </div>
      </div>

      <div className="container-site grid items-end gap-8 pb-10 lg:grid-cols-[1fr_minmax(0,26rem)]">
        <p className="text-sm text-ink-foreground/60">
          © {new Date().getFullYear()} Prisma Aulas. Todos os direitos reservados.
        </p>
        {/* Mapa no canto inferior direito */}
        <div className="overflow-hidden rounded-2xl border border-ink-foreground/20">
          <iframe
            title="Mapa: UFU Campus Santa Mônica, Uberlândia"
            src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-52 w-full border-0"
          />
        </div>
      </div>
    </footer>
  );
}

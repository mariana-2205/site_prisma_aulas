import { site, whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

import { BrandIcon } from "./BrandIcon";

const links = [
  { name: "instagram", label: "Instagram da Prisma Aulas", href: site.instagram },
  { name: "youtube", label: "YouTube da Prisma Aulas", href: site.youtube },
  { name: "whatsapp", label: "WhatsApp da Prisma Aulas", href: whatsappUrl },
] as const;

export function SocialLinks({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {links.map((l) => (
        <li key={l.name}>
          <a
            href={l.href}
            target="_blank"
            rel="noreferrer"
            aria-label={l.label}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-full border transition-colors",
              tone === "light"
                ? "border-ink-foreground/25 text-ink-foreground hover:bg-ink-foreground hover:text-ink"
                : "border-border text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground",
            )}
          >
            <BrandIcon name={l.name} className="size-4.5" />
          </a>
        </li>
      ))}
    </ul>
  );
}

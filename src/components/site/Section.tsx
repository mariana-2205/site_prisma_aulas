import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("inline-flex items-center gap-2 text-sm font-bold tracking-[0.18em] text-primary uppercase", className)}>
      <span className="h-0.5 w-8 bg-prisma" aria-hidden="true" />
      {children}
    </p>
  );
}

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-20 size-80 rotate-12 bg-prisma opacity-90 [clip-path:polygon(50%_0,100%_100%,0_100%)]"
      />
      <div className="container-site relative py-16 sm:py-20">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{text}</p>
      </div>
    </section>
  );
}

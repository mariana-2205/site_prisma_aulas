import { cn } from "@/lib/utils";

export function PrismaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-10", className)} aria-hidden="true">
      <defs>
        <linearGradient id="prisma-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--brand-yellow)" />
          <stop offset="0.45" stopColor="var(--brand-orange)" />
          <stop offset="1" stopColor="var(--brand-red)" />
        </linearGradient>
      </defs>
      <path d="M32 6 60 56H4Z" fill="url(#prisma-mark)" />
      <path d="M32 6 32 56H4Z" fill="white" fillOpacity="0.3" />
    </svg>
  );
}

export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <PrismaMark />
      <span
        className={cn(
          "font-display text-2xl leading-none font-extrabold tracking-tight",
          tone === "light" ? "text-ink-foreground" : "text-foreground",
        )}
      >
        Prisma
        <span className={tone === "light" ? "text-brand-orange" : "text-primary"}> Aulas</span>
      </span>
    </span>
  );
}

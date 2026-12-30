import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";

import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/site";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 6000;

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part.replace(/\./g, "")[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/** Passador de comentários com transição deslizante, swipe, teclado e pausa automática. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const total = testimonials.length;

  const go = (delta: number) => setIndex((i) => (i + delta + total) % total);

  useEffect(() => {
    if (paused || hovering || total <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, hovering, total]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  }

  function onTouchStart(e: TouchEvent<HTMLDivElement>) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function onTouchEnd(e: TouchEvent<HTMLDivElement>) {
    const start = touchStartX.current;
    const end = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    if (start === null || end === null) return;
    const diff = start - end;
    if (Math.abs(diff) > 45) go(diff > 0 ? 1 : -1);
  }

  return (
    <div
      className="mx-auto max-w-4xl outline-none"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Depoimentos de alunos"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <div
        className="relative overflow-hidden rounded-[2rem] border border-border bg-card text-card-foreground shadow-soft"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div aria-hidden="true" className="h-1.5 w-full bg-prisma" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -bottom-16 size-56 bg-prisma opacity-10 [clip-path:polygon(50%_0,100%_100%,0_100%)]"
        />

        {/* Cabeçalho fixo do card: aspas, estrelas e contador */}
        <div className="relative z-10 flex items-center justify-between gap-4 px-7 pt-7 sm:px-12 sm:pt-10">
          <div className="flex items-center gap-3">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary">
              <Quote className="size-5" aria-hidden="true" />
            </span>
            <div className="flex items-center gap-1" aria-label="Avaliação 5 de 5 estrelas">
              {Array.from({ length: 5 }).map((_, starIndex) => (
                <Star
                  key={starIndex}
                  className="size-4 fill-brand-orange text-brand-orange"
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>
          <span className="font-display text-sm font-extrabold tracking-widest text-muted-foreground tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        {/* Trilha deslizante dos depoimentos */}
        <div
          aria-live={paused || hovering ? "polite" : "off"}
          className="relative z-10 flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              aria-hidden={i !== index}
              className="flex w-full shrink-0 flex-col justify-between px-7 pt-6 pb-8 sm:px-12 sm:pt-8 sm:pb-12"
            >
              <blockquote className="font-display text-xl leading-snug font-semibold sm:text-3xl sm:leading-snug">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-hot font-display text-base font-extrabold text-primary-foreground shadow-soft"
                >
                  {initialsOf(t.name)}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-bold text-foreground">{t.name}</p>
                  <p className="truncate text-sm text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Controles: anterior, indicadores, pausa/play e próximo */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon-lg"
            className="rounded-full bg-card shadow-soft hover:border-primary hover:text-primary"
            onClick={() => go(-1)}
            aria-label="Comentário anterior"
          >
            <ChevronLeft />
          </Button>
          <Button
            variant="outline"
            size="icon-lg"
            className="rounded-full bg-card shadow-soft hover:border-primary hover:text-primary"
            onClick={() => go(1)}
            aria-label="Próximo comentário"
          >
            <ChevronRight />
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            className="rounded-full text-muted-foreground hover:text-foreground"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Retomar rotação automática" : "Pausar rotação automática"}
            aria-pressed={paused}
          >
            {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
          </Button>
        </div>

        <div className="flex items-center gap-2">
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Ver comentário de ${t.name}`}
              aria-current={i === index}
              className={cn(
                "h-2.5 rounded-full transition-all duration-300",
                i === index ? "w-8 bg-hot" : "w-2.5 bg-foreground/25 hover:bg-foreground/50",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

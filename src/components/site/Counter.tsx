import { useEffect, useMemo, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const formatter = new Intl.NumberFormat("pt-BR");
const CELL_EM = 1.15;
const TOTAL_MS = 1800;
const STAGGER_MS = 90;

type DigitItem = {
  kind: "digit";
  target: number;
  strip: number[];
  delayMs: number;
  durationMs: number;
};

type SepItem = {
  kind: "sep";
  char: string;
};

type CounterChar = DigitItem | SepItem;

/**
 * Contador com efeito de odômetro (cada dígito rola em cascata) e destaque suave ao finalizar.
 * Mantém o texto final acessível via sr-only.
 */
export function Counter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [started, setStarted] = useState(false);
  const [done, setDone] = useState(false);

  const formatted = useMemo(() => formatter.format(value), [value]);

  const chars = useMemo<CounterChar[]>(() => {
    const digitCount = formatted.replace(/\D/g, "").length;
    let digitOrder = 0;
    return formatted.split("").map((char) => {
      if (!/^\d$/.test(char)) return { kind: "sep", char };
      const target = Number(char);
      const order = digitOrder++;
      // Número de voltas: 2 para contadores de 1 dígito (ex.: "8") e alternado 1–2 nos demais,
      // mantendo um ritmo visual equilibrado enquanto todos param juntos em TOTAL_MS.
      const loops = digitCount === 1 ? 2 : 1 + (order % 2);
      const strip: number[] = [];
      for (let l = 0; l < loops; l++) {
        for (let d = 0; d <= 9; d++) strip.push(d);
      }
      for (let d = 0; d <= target; d++) strip.push(d);
      const delayMs = order * STAGGER_MS;
      return {
        kind: "digit",
        target,
        strip,
        delayMs,
        durationMs: Math.max(400, TOTAL_MS - delayMs),
      };
    });
  }, [formatted]);

  const totalMs = TOTAL_MS;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf1 = 0;
    let raf2 = 0;
    let doneTimer = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        // Dois frames garantem que a posição inicial (dígito 0) seja pintada antes da rolagem.
        raf1 = requestAnimationFrame(() => {
          raf2 = requestAnimationFrame(() => {
            setStarted(true);
            doneTimer = window.setTimeout(() => setDone(true), totalMs + 40);
          });
        });
      },
      { threshold: 0.15 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.clearTimeout(doneTimer);
    };
  }, [totalMs]);

  return (
    <span
      ref={ref}
      className={cn("inline-flex items-center justify-center tabular-nums", done && "animate-counter-pop")}
    >
      <span className="sr-only">
        {prefix}
        {formatted}
        {suffix}
      </span>
      <span aria-hidden="true" className="inline-flex items-center" style={{ lineHeight: `${CELL_EM}em` }}>
        {prefix && <span className="inline-block">{prefix}</span>}
        <span
          className="inline-flex items-start overflow-hidden"
          style={{ height: `${CELL_EM}em`, lineHeight: `${CELL_EM}em` }}
        >
          {chars.map((item, idx) => {
            if (item.kind === "sep") {
              return (
                <span key={`sep-${idx}`} className="inline-block" style={{ height: `${CELL_EM}em`, lineHeight: `${CELL_EM}em` }}>
                  {item.char}
                </span>
              );
            }
            const stopIndex = item.strip.length - 1;
            const translateY = started ? `-${stopIndex * CELL_EM}em` : "0em";
            return (
              <span
                key={`dig-${idx}`}
                className="inline-block overflow-hidden"
                style={{ height: `${CELL_EM}em`, lineHeight: `${CELL_EM}em` }}
              >
                <span
                  className="flex flex-col will-change-transform"
                  style={{
                    transform: `translateY(${translateY})`,
                    transitionProperty: "transform",
                    transitionDuration: `${item.durationMs}ms`,
                    transitionDelay: `${item.delayMs}ms`,
                    transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                >
                  {item.strip.map((d, di) => (
                    <span
                      key={di}
                      className="block shrink-0 text-center"
                      style={{ height: `${CELL_EM}em`, lineHeight: `${CELL_EM}em` }}
                    >
                      {d}
                    </span>
                  ))}
                </span>
              </span>
            );
          })}
        </span>
        {suffix && <span className="inline-block whitespace-pre">{suffix}</span>}
      </span>
    </span>
  );
}

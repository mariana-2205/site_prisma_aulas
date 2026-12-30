import { PrismaMark } from "./Logo";

/** Tela de carregamento na primeira visita. Some só com CSS e nunca bloqueia cliques. */
export function SplashScreen() {
  return (
    <div
      aria-hidden="true"
      className="splash pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-ink"
    >
      <PrismaMark className="splash-mark size-24" />
      <div className="splash-beam h-1.5 w-56 rounded-full bg-prisma" />
      <p className="font-display text-2xl font-extrabold text-ink-foreground">
        Prisma <span className="text-brand-orange">Aulas</span>
      </p>
    </div>
  );
}

import { siInstagram, siWhatsapp, siYoutube } from "simple-icons";

import { cn } from "@/lib/utils";

const icons = { instagram: siInstagram, whatsapp: siWhatsapp, youtube: siYoutube } as const;

export function BrandIcon({ name, className }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={cn("size-5 fill-current", className)} aria-hidden="true">
      <path d={icons[name].path} />
    </svg>
  );
}

import { whatsappUrl } from "@/lib/site";

import { BrandIcon } from "./BrandIcon";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar pelo WhatsApp"
      className="bg-whatsapp fixed right-5 bottom-5 z-40 inline-flex size-14 items-center justify-center rounded-full text-white shadow-soft transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
    >
      <BrandIcon name="whatsapp" className="size-7" />
    </a>
  );
}

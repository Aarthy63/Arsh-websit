import { MessageCircle } from "lucide-react";

import { buildWhatsAppUrl } from "@/lib/enquiry";

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl("Hello ARSH by Bushraa Sharif, I would like to know more about your collection.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with ARSH by Bushraa Sharif on WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lift transition-transform hover:scale-105 sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="size-7" />
    </a>
  );
}

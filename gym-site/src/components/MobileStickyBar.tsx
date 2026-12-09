"use client";

import { MessageCircle, Phone } from "lucide-react";
import { gymConfig, getWhatsAppUrl } from "@/config/gym";

export function MobileStickyBar() {
  const { contact } = gymConfig;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md lg:hidden"
      role="navigation"
      aria-label="Quick contact"
    >
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href={`tel:${contact.phoneRaw}`}
          className="inline-flex min-h-12 items-center justify-center gap-2 border border-line-strong bg-ink-soft font-display text-xs tracking-wideish text-fog transition-colors hover:border-lime hover:text-lime"
        >
          <Phone size={16} aria-hidden />
          Call Now
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 bg-lime font-display text-xs tracking-wideish text-ink transition-colors hover:bg-lime-soft"
        >
          <MessageCircle size={16} aria-hidden />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

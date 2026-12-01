import { CalendarCheck, Navigation, Phone } from "lucide-react";
import type { ClientConfig } from "@/types/clientConfig";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

interface MobileStickyBarProps {
  config: ClientConfig;
}

export function MobileStickyBar({ config }: MobileStickyBarProps) {
  const bookHref = config.features.enableBookingBuilder
    ? "#wash-builder"
    : buildGeneralWhatsAppUrl(
        config.contact.whatsappNumber,
        config.brand.shortName
      );
  const bookExternal = !config.features.enableBookingBuilder;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--hairline)] px-4 py-2 backdrop-blur-md md:hidden"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg) 94%, transparent)",
        paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))",
      }}
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={`tel:${config.contact.phoneHref}`}
          className="flex h-11 items-center justify-center gap-1.5 border border-[var(--hairline-strong)] bg-[var(--surface)] px-2 text-xs font-medium text-[var(--text-primary)] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
          style={{ borderRadius: "var(--radius-control)" }}
        >
          <Phone
            className="h-4 w-4 text-[var(--text-muted)]"
            strokeWidth={1.5}
          />
          <span>Call</span>
        </a>

        <a
          href={config.location.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center justify-center gap-1.5 border border-[var(--hairline-strong)] bg-[var(--surface)] px-2 text-xs font-medium text-[var(--text-primary)] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
          style={{ borderRadius: "var(--radius-control)" }}
        >
          <Navigation
            className="h-4 w-4 text-[var(--text-muted)]"
            strokeWidth={1.5}
          />
          <span>Directions</span>
        </a>

        <a
          href={bookHref}
          target={bookExternal ? "_blank" : undefined}
          rel={bookExternal ? "noopener noreferrer" : undefined}
          className="flex h-11 items-center justify-center gap-1.5 px-2 text-xs font-medium transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
          style={{
            backgroundColor: "var(--primary)",
            color: "var(--primary-fg)",
            borderRadius: "var(--radius-control)",
            boxShadow: "var(--top-highlight)",
          }}
        >
          <CalendarCheck className="h-4 w-4" strokeWidth={1.5} />
          <span>Book slot</span>
        </a>
      </div>
    </div>
  );
}

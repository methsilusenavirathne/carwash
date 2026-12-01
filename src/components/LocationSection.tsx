import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import type { ClientConfig } from "@/types/clientConfig";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

interface LocationSectionProps {
  config: ClientConfig;
}

export function LocationSection({ config }: LocationSectionProps) {
  const generalWaUrl = buildGeneralWhatsAppUrl(
    config.contact.whatsappNumber,
    config.brand.shortName
  );

  return (
    <section id="location" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-xl">
            <p className="text-sm font-normal text-[var(--text-muted)]">
              Visit the bays
            </p>
            <h2 className="mt-2 text-2xl font-medium leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
              Drive in or message ahead
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)] sm:text-base">
              Direct road access along {config.location.addressLine} with space
              for cars, SUVs, vans, and bikes.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact & Hours Ledger Card */}
          <Reveal className="flex lg:col-span-5">
            <div
              className="flex w-full flex-col justify-between border border-[var(--hairline)] bg-[var(--surface)] p-6"
              style={{
                borderRadius: "var(--radius-panel)",
                boxShadow: "var(--shadow-card)",
              }}
            >
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-medium text-[var(--text-primary)]">
                  {config.brand.name}
                </h3>
                {config.brand.established && (
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    {config.brand.established}
                  </p>
                )}
              </div>

              <div className="space-y-5 border-t border-[var(--hairline)] pt-5">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-xs font-normal text-[var(--text-muted)]">
                      Address
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                      {config.location.addressLine}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {config.location.city}
                    </p>
                    {config.location.landmark && (
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        {config.location.landmark}
                      </p>
                    )}
                  </div>
                </div>

                {/* Daily Hours */}
                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-xs font-normal text-[var(--text-muted)]">
                      Opening hours
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                      {config.location.daysDisplay}
                    </p>
                    <p className="font-mono text-sm tabular-nums text-[var(--text-primary)]">
                      {config.location.hoursDisplay}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: "var(--positive)" }}
                        aria-hidden="true"
                      />
                      {config.location.walkInsNote}
                    </span>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-xs font-normal text-[var(--text-muted)]">
                      Hotline &amp; WhatsApp
                    </p>
                    <a
                      href={`tel:${config.contact.phoneHref}`}
                      className="mt-0.5 block font-mono text-base font-medium tabular-nums text-[var(--text-primary)] hover:underline"
                    >
                      {config.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col gap-2 border-t border-[var(--hairline)] pt-5">
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`tel:${config.contact.phoneHref}`}
                  className="inline-flex h-10 items-center justify-center gap-2 border border-[var(--hairline-strong)] bg-[var(--surface-raised)] px-3 text-sm font-medium text-[var(--text-primary)] transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98]"
                  style={{
                    borderRadius: "var(--radius-control)",
                    boxShadow: "var(--top-highlight)",
                  }}
                >
                  <Phone
                    className="h-4 w-4 text-[var(--text-muted)]"
                    strokeWidth={1.5}
                  />
                  <span>Call</span>
                </a>

                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-2 px-3 text-sm font-medium transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98]"
                  style={{
                    backgroundColor: "var(--primary)",
                    color: "var(--primary-fg)",
                    borderRadius: "var(--radius-control)",
                    boxShadow: "var(--top-highlight)",
                  }}
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  <span>WhatsApp</span>
                </a>
              </div>

              <a
                href={config.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-2 border border-[var(--hairline-strong)] bg-transparent px-4 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--surface-raised)]"
                style={{ borderRadius: "var(--radius-control)" }}
              >
                <Navigation
                  className="h-4 w-4 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                />
                <span>Open in Google Maps</span>
                <ExternalLink
                  className="h-3.5 w-3.5 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                />
              </a>
            </div>
            </div>
          </Reveal>

          {/* Responsive Google Maps Embed */}
          <Reveal delay={0.06} className="lg:col-span-7">
            <div
              className="h-full overflow-hidden border border-[var(--hairline)] bg-[var(--surface)]"
              style={{
                borderRadius: "var(--radius-panel)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <iframe
                title={`${config.brand.shortName} Location Map`}
                src={config.location.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[320px] w-full border-0 sm:h-[380px] lg:h-full lg:min-h-[420px]"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

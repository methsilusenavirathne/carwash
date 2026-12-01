"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { ClientConfig } from "@/types/clientConfig";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

interface FooterProps {
  config: ClientConfig;
}

const emptySubscribe = () => () => {};

function useCurrentYear(): number {
  return useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );
}

export function Footer({ config }: FooterProps) {
  const currentYear = useCurrentYear();

  const showResultsLink =
    config.features.enableBeforeAfter || config.features.enableGallery;

  const navLinks = [
    { label: "Packages", href: "#packages", show: true },
    {
      label: "Wash builder",
      href: "#wash-builder",
      show: config.features.enableBookingBuilder,
    },
    { label: "Results & gallery", href: "#results", show: showResultsLink },
    { label: "Reviews", href: "#reviews", show: true },
    { label: "Location", href: "#location", show: true },
  ].filter((link) => link.show);

  const whatsappUrl = buildGeneralWhatsAppUrl(
    config.contact.whatsappNumber,
    config.brand.shortName
  );

  const hasSocials = Boolean(
    config.contact.facebookUrl || config.contact.instagramUrl
  );

  return (
    <footer className="border-t border-[var(--hairline)] bg-[var(--surface)] pb-24 pt-12 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Column 1 — Brand & Hours */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
              aria-label={config.brand.name}
            >
              {config.brand.logoUrl ? (
                <div
                  className="relative h-8 w-8 shrink-0 overflow-hidden border border-[var(--hairline-strong)] bg-[var(--bg)]"
                  style={{ borderRadius: "var(--radius-control)" }}
                >
                  <Image
                    src={config.brand.logoUrl}
                    alt={config.brand.shortName}
                    fill
                    sizes="32px"
                    className="object-contain p-1"
                  />
                </div>
              ) : (
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--hairline-strong)] bg-[var(--surface-raised)] font-mono text-xs font-medium text-[var(--text-primary)]"
                  style={{ borderRadius: "var(--radius-control)" }}
                >
                  {config.brand.monogram}
                </span>
              )}
              <span className="text-base font-medium leading-snug text-[var(--text-primary)]">
                {config.brand.name}
              </span>
            </a>

            <p className="mt-3 max-w-sm text-sm leading-6 text-[var(--text-secondary)]">
              {config.brand.tagline}
            </p>

            {/* Hours Block */}
            <div className="mt-5 border-t border-dashed border-[var(--hairline-strong)] pt-4">
              <div className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                />
                <div className="text-xs leading-5">
                  <p className="text-[var(--text-secondary)]">
                    {config.location.daysDisplay}
                  </p>
                  <p className="font-mono font-medium tabular-nums text-[var(--text-primary)]">
                    {config.location.hoursDisplay}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: "var(--positive)" }}
                      aria-hidden="true"
                    />
                    <span>{config.location.walkInsNote}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2 — Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-medium text-[var(--text-muted)]">
              Quick navigation
            </h3>
            <nav
              aria-label="Footer navigation"
              className="mt-4 flex flex-col gap-2.5"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="w-fit text-sm text-[var(--text-secondary)] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3 — Direct Contact & Location */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-medium text-[var(--text-muted)]">
              Direct contact &amp; location
            </h3>

            <div className="mt-4 space-y-3.5 text-sm">
              {/* Clickable Phone */}
              <a
                href={`tel:${config.contact.phoneHref}`}
                className="flex items-center gap-2.5 font-mono tabular-nums text-[var(--text-primary)] transition-colors duration-150 hover:text-[var(--text-secondary)]"
              >
                <Phone
                  className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                />
                <span>{config.contact.phoneDisplay}</span>
              </a>

              {/* Direct WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                />
                <span>WhatsApp desk</span>
                <ExternalLink
                  className="h-3.5 w-3.5 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                />
              </a>

              {/* Street Address & Google Maps */}
              <div className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="text-[var(--text-primary)]">
                    {config.location.addressLine}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {config.location.city}
                  </p>
                  <a
                    href={config.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </a>
                </div>
              </div>

              {/* Optional Social Links */}
              {hasSocials && (
                <div className="flex flex-wrap items-center gap-4 border-t border-[var(--hairline)] pt-3">
                  {config.contact.facebookUrl && (
                    <a
                      href={config.contact.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 text-[var(--text-muted)]"
                        aria-hidden="true"
                      >
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                      <span>Facebook</span>
                    </a>
                  )}
                  {config.contact.instagramUrl && (
                    <a
                      href={config.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-4 w-4 text-[var(--text-muted)]"
                        aria-hidden="true"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                      <span>Instagram</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[var(--hairline)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>
            © <span className="font-mono tabular-nums">{currentYear}</span>{" "}
            {config.brand.name}. All rights reserved.
          </p>
          <p className="font-mono tabular-nums">
            {config.location.addressLine} · {config.contact.phoneDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}

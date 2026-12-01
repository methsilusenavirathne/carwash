"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import type { ClientConfig } from "@/types/clientConfig";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { STUDIO_DURATION, STUDIO_EASE } from "@/lib/motion";

interface NavbarProps {
  config: ClientConfig;
}

export function Navbar({ config }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const showResultsLink =
    config.features.enableBeforeAfter || config.features.enableGallery;

  const navLinks = [
    { label: "Packages", href: "#packages", show: true },
    {
      label: "Wash builder",
      href: "#wash-builder",
      show: config.features.enableBookingBuilder,
    },
    { label: "Results", href: "#results", show: showResultsLink },
    { label: "Reviews", href: "#reviews", show: true },
    { label: "Location", href: "#location", show: true },
  ].filter((link) => link.show);

  const bookHref = config.features.enableBookingBuilder
    ? "#wash-builder"
    : buildGeneralWhatsAppUrl(
        config.contact.whatsappNumber,
        config.brand.shortName
      );
  const bookExternal = !config.features.enableBookingBuilder;

  return (
    <header
      className="sticky top-0 z-40 border-b border-[var(--hairline)] backdrop-blur-md"
      style={{
        backgroundColor: "color-mix(in srgb, var(--bg) 90%, transparent)",
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand Mark + Wordmark */}
        <a
          href="#top"
          className="flex min-w-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          aria-label={config.brand.name}
        >
          {config.brand.logoUrl ? (
            <div
              className="relative h-8 w-8 shrink-0 overflow-hidden border border-[var(--hairline-strong)] bg-[var(--surface)]"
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
          <div className="min-w-0">
            <span className="block truncate text-base font-medium leading-none text-[var(--text-primary)]">
              {config.brand.shortName}
            </span>
            <span className="mt-1 hidden truncate text-xs font-normal leading-none text-[var(--text-muted)] sm:block">
              {config.location.addressLine}
            </span>
          </div>
        </a>

        {/* Desktop Anchor Links */}
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-normal text-[var(--text-muted)] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions: Quiet Phone Link + Single Primary Button */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={`tel:${config.contact.phoneHref}`}
            className="hidden items-center gap-2 font-mono text-sm font-normal tabular-nums text-[var(--text-secondary)] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[var(--text-primary)] sm:inline-flex"
          >
            <Phone className="h-4 w-4 text-[var(--text-muted)]" strokeWidth={1.5} />
            <span>{config.contact.phoneDisplay}</span>
          </a>

          <a
            href={bookHref}
            target={bookExternal ? "_blank" : undefined}
            rel={bookExternal ? "noopener noreferrer" : undefined}
            className="inline-flex h-9 items-center justify-center px-4 text-sm font-medium transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
            style={{
              backgroundColor: "var(--primary)",
              color: "var(--primary-fg)",
              borderRadius: "var(--radius-control)",
              boxShadow: "var(--top-highlight)",
            }}
          >
            Book slot
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--text-primary)] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--surface-raised)] active:scale-[0.96] md:hidden"
            style={{ borderRadius: "var(--radius-control)" }}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileMenuOpen ? (
                <motion.span
                  key="close-icon"
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.18, ease: STUDIO_EASE }}
                  className="inline-flex items-center justify-center"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </motion.span>
              ) : (
                <motion.span
                  key="menu-icon"
                  initial={{ opacity: 0, rotate: 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: -90 }}
                  transition={{ duration: 0.18, ease: STUDIO_EASE }}
                  className="inline-flex items-center justify-center"
                >
                  <Menu className="h-4 w-4" strokeWidth={1.5} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Animated Mobile Dropdown Panel (Overlay so page flow never shifts) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: STUDIO_DURATION.fast, ease: STUDIO_EASE }}
            className="absolute inset-x-0 top-full border-b border-[var(--hairline)] bg-[var(--surface)] px-4 py-3 md:hidden"
            style={{ boxShadow: "var(--shadow-float)" }}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: STUDIO_DURATION.fast,
                    delay: idx * 0.04,
                    ease: STUDIO_EASE,
                  }}
                  className="flex h-10 items-center px-3 text-sm font-normal text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--surface-raised)]"
                  style={{ borderRadius: "var(--radius-control)" }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href={`tel:${config.contact.phoneHref}`}
                onClick={() => setMobileMenuOpen(false)}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: STUDIO_DURATION.fast,
                  delay: navLinks.length * 0.04,
                  ease: STUDIO_EASE,
                }}
                className="mt-2 flex h-10 items-center gap-2 border-t border-[var(--hairline)] px-3 pt-2 font-mono text-sm tabular-nums text-[var(--text-secondary)]"
              >
                <Phone
                  className="h-4 w-4 text-[var(--text-muted)]"
                  strokeWidth={1.5}
                />
                <span>Call {config.contact.phoneDisplay}</span>
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

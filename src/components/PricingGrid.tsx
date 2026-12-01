"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bike,
  Car,
  CarFront,
  Check,
  Truck,
} from "lucide-react";
import type {
  ClientConfig,
  ServiceCategory,
  VehicleType,
} from "@/types/clientConfig";
import {
  buildGeneralWhatsAppUrl,
  formatDuration,
  formatLKR,
} from "@/lib/whatsapp";
import { STUDIO_DURATION, STUDIO_EASE } from "@/lib/motion";
import { Reveal } from "@/components/Reveal";

interface PricingGridProps {
  config: ClientConfig;
  selectedVehicle: VehicleType;
  onSelectVehicle: (vehicle: VehicleType) => void;
  onSelectPackage: (packageId: string, vehicle: VehicleType) => void;
}

const CATEGORIES: Array<{ id: ServiceCategory; label: string }> = [
  { id: "washing", label: "Washing" },
  { id: "detailing", label: "Detailing" },
  { id: "protection", label: "Protection" },
];

const VEHICLE_ICONS: Record<VehicleType, typeof Car> = {
  car: Car,
  suv: CarFront,
  van: Truck,
  bike: Bike,
};

export function PricingGrid({
  config,
  selectedVehicle,
  onSelectVehicle,
  onSelectPackage,
}: PricingGridProps) {
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategory>("washing");

  const filteredPackages = config.packages.filter(
    (pkg) => pkg.category === activeCategory
  );

  const activeVehicleObj =
    config.vehicles.find((v) => v.id === selectedVehicle) ?? config.vehicles[0];

  return (
    <section
      id="packages"
      className="scroll-mt-20 border-b border-[var(--hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header + Vehicle Size Switcher */}
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-sm font-normal text-[var(--text-muted)]">
                Service menu &amp; LKR rates
              </p>
              <h2 className="mt-2 text-2xl font-medium leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
                Published packages by vehicle size
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)] sm:text-base">
                Pick a category and switch vehicle size to check exact rates
                before you drive in.
              </p>
            </div>

            {/* Vehicle Size Price Preview Switcher with gliding layoutId indicator */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-normal text-[var(--text-muted)]">
                Showing rates for
              </span>
              <div
                className="inline-grid grid-cols-4 gap-1 border border-[var(--hairline)] bg-[var(--surface)] p-1"
                style={{ borderRadius: "var(--radius-panel)" }}
                role="group"
                aria-label="Preview pricing by vehicle type"
              >
                {config.vehicles.map((vehicle) => {
                  const Icon = VEHICLE_ICONS[vehicle.id];
                  const isSelected = vehicle.id === selectedVehicle;
                  return (
                    <button
                      key={vehicle.id}
                      type="button"
                      onClick={() => onSelectVehicle(vehicle.id)}
                      className="relative flex h-9 items-center justify-center gap-1.5 px-2.5 text-xs font-medium transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--primary)] sm:px-3"
                      style={{
                        color: isSelected
                          ? "var(--text-primary)"
                          : "var(--text-muted)",
                        borderRadius: "var(--radius-control)",
                      }}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="pricing-vehicle-pill"
                          transition={{
                            duration: STUDIO_DURATION.fast,
                            ease: STUDIO_EASE,
                          }}
                          className="absolute inset-0 border border-[var(--hairline-strong)] bg-[var(--surface-raised)]"
                          style={{
                            borderRadius: "var(--radius-control)",
                            boxShadow: "var(--top-highlight)",
                          }}
                          aria-hidden="true"
                        />
                      )}
                      <Icon
                        className="relative z-10 h-4 w-4 shrink-0"
                        strokeWidth={1.5}
                        style={{
                          color: isSelected
                            ? "var(--primary)"
                            : "var(--text-muted)",
                        }}
                      />
                      <span className="relative z-10 truncate">
                        {vehicle.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Hairline Category Tabs with gliding layoutId underline */}
        <div
          className="mt-10 flex gap-6 overflow-x-auto border-b border-[var(--hairline)]"
          role="tablist"
          aria-label="Service categories"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            const count = config.packages.filter(
              (p) => p.category === category.id
            ).length;
            if (count === 0) return null;

            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className="relative inline-flex shrink-0 items-center gap-2 pb-3 text-sm font-medium transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                style={{
                  color: isActive
                    ? "var(--text-primary)"
                    : "var(--text-muted)",
                }}
              >
                <span>{category.label}</span>
                <span className="font-mono text-xs font-normal tabular-nums text-[var(--text-muted)]">
                  {String(count).padStart(2, "0")}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="pricing-category-underline"
                    transition={{
                      duration: STUDIO_DURATION.fast,
                      ease: STUDIO_EASE,
                    }}
                    className="absolute inset-x-0 bottom-0 h-0.5"
                    style={{ backgroundColor: "var(--primary)" }}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tiered Package Cards with subtle 0.05s stagger */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {filteredPackages.map((pkg, idx) => {
            const price = pkg.prices[selectedVehicle];
            const isPopular = Boolean(pkg.popular);

            return (
              <Reveal key={pkg.id} delay={idx * 0.05} className="flex">
                <article
                  className="relative flex w-full flex-col overflow-hidden border bg-[var(--surface)] p-6"
                  style={{
                    borderColor: isPopular
                      ? "var(--hairline-strong)"
                      : "var(--hairline)",
                    borderRadius: "var(--radius-panel)",
                    boxShadow: "var(--shadow-card)",
                  }}
                >
                  {/* Quiet 2px Top Accent Strip for Popular Tier */}
                  {isPopular && (
                    <div
                      className="absolute inset-x-0 top-0 h-0.5"
                      style={{ backgroundColor: "var(--primary)" }}
                      aria-hidden="true"
                    />
                  )}

                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-medium leading-snug text-[var(--text-primary)]">
                      {pkg.name}
                    </h3>
                    {isPopular && (
                      <span
                        className="shrink-0 px-2 py-0.5 text-xs font-medium"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          color: "var(--primary)",
                          borderRadius: "var(--radius-chip)",
                        }}
                      >
                        {pkg.badge || "Most popular"}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                    {pkg.tagline}
                  </p>

                  {/* Tabular LKR Price Block */}
                  <div className="mt-6 border-y border-[var(--hairline)] py-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <div>
                        <span className="text-xs font-normal text-[var(--text-muted)]">
                          {activeVehicleObj.label}
                        </span>
                        <p className="mt-1 font-mono text-[28px] font-medium leading-none tabular-nums text-[var(--text-primary)]">
                          {formatLKR(price)}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-normal tabular-nums text-[var(--text-muted)]">
                        ~{formatDuration(pkg.durationMins)}
                      </span>
                    </div>

                    {/* Other Vehicle Rates Reference */}
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs tabular-nums text-[var(--text-muted)]">
                      {config.vehicles
                        .filter((v) => v.id !== selectedVehicle)
                        .map((v) => (
                          <span key={v.id}>
                            {v.shortLabel}{" "}
                            <span className="text-[var(--text-secondary)]">
                              {pkg.prices[v.id].toLocaleString("en-LK")}
                            </span>
                          </span>
                        ))}
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-[var(--text-secondary)]"
                      >
                        <Check
                          className="mt-1 h-4 w-4 shrink-0 text-[var(--text-muted)]"
                          strokeWidth={1.5}
                        />
                        <span className="leading-snug">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Select & Customize Action */}
                  {config.features.enableBookingBuilder ? (
                    <button
                      type="button"
                      onClick={() => onSelectPackage(pkg.id, selectedVehicle)}
                      className="mt-6 inline-flex h-10 w-full items-center justify-center gap-2 px-4 text-sm font-medium transition-[background-color,border-color,opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                      style={{
                        backgroundColor: isPopular
                          ? "var(--primary)"
                          : "var(--surface-raised)",
                        color: isPopular
                          ? "var(--primary-fg)"
                          : "var(--text-primary)",
                        border: isPopular
                          ? "1px solid transparent"
                          : "1px solid var(--hairline-strong)",
                        borderRadius: "var(--radius-control)",
                        boxShadow: "var(--top-highlight)",
                      }}
                    >
                      <span>Select &amp; customize</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  ) : (
                    <a
                      href={buildGeneralWhatsAppUrl(
                        config.contact.whatsappNumber,
                        config.brand.shortName
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex h-10 w-full items-center justify-center gap-2 px-4 text-sm font-medium transition-[background-color,opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98]"
                      style={{
                        backgroundColor: isPopular
                          ? "var(--primary)"
                          : "var(--surface-raised)",
                        color: isPopular
                          ? "var(--primary-fg)"
                          : "var(--text-primary)",
                        border: isPopular
                          ? "1px solid transparent"
                          : "1px solid var(--hairline-strong)",
                        borderRadius: "var(--radius-control)",
                        boxShadow: "var(--top-highlight)",
                      }}
                    >
                      <span>Book on WhatsApp</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </a>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

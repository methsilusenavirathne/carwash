"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bike,
  Car,
  CarFront,
  Check,
  MessageCircle,
  Plus,
  ShieldCheck,
  Truck,
} from "lucide-react";
import type {
  ClientConfig,
  ServiceCategory,
  VehicleType,
} from "@/types/clientConfig";
import {
  buildWhatsAppBookingUrl,
  formatDuration,
  formatLKR,
} from "@/lib/whatsapp";
import { STUDIO_DURATION, STUDIO_EASE } from "@/lib/motion";
import { Reveal } from "@/components/Reveal";

interface WashBuilderProps {
  config: ClientConfig;
  selectedVehicle: VehicleType;
  selectedPackageId: string;
  packageFilter: "all" | ServiceCategory;
  onChangePackageFilter: (filter: "all" | ServiceCategory) => void;
  onChangeVehicle: (vehicle: VehicleType) => void;
  onChangePackage: (packageId: string) => void;
}

type DayOption = "today" | "tomorrow" | "custom";

const VEHICLE_ICONS: Record<VehicleType, typeof Car> = {
  car: Car,
  suv: CarFront,
  van: Truck,
  bike: Bike,
};

const PACKAGE_FILTERS: Array<{ id: "all" | ServiceCategory; label: string }> = [
  { id: "all", label: "All" },
  { id: "washing", label: "Washing" },
  { id: "detailing", label: "Detailing" },
  { id: "protection", label: "Protection" },
];

function getLocalTodayIso(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function WashBuilder({
  config,
  selectedVehicle,
  selectedPackageId,
  packageFilter,
  onChangePackageFilter,
  onChangeVehicle,
  onChangePackage,
}: WashBuilderProps) {
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [dayOption, setDayOption] = useState<DayOption>("today");
  const [customDate, setCustomDate] = useState<string>("");
  const [minDate, setMinDate] = useState<string>("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>(
    config.timeSlots[1] ?? config.timeSlots[0] ?? "11:00 AM"
  );
  const [customerName, setCustomerName] = useState<string>("");
  const [plateNumber, setPlateNumber] = useState<string>("");

  const handleSelectDayOption = (opt: DayOption) => {
    setDayOption(opt);
    if (opt === "custom") {
      const todayIso = getLocalTodayIso();
      setMinDate((prev) => prev || todayIso);
      setCustomDate((prev) => prev || todayIso);
    }
  };

  if (!config.features.enableBookingBuilder) {
    return null;
  }

  const activeVehicle =
    config.vehicles.find((v) => v.id === selectedVehicle) ?? config.vehicles[0];

  const activePackage =
    config.packages.find((p) => p.id === selectedPackageId) ??
    config.packages[0];

  const selectedAddons = config.addons.filter((addon) =>
    selectedAddonIds.includes(addon.id)
  );

  const packagePrice = activePackage.prices[selectedVehicle];
  const addonsPrice = selectedAddons.reduce((sum, a) => sum + a.price, 0);
  const totalPrice = packagePrice + addonsPrice;
  const totalMins =
    activePackage.durationMins +
    selectedAddons.reduce((sum, a) => sum + a.durationMins, 0);

  const visiblePackages =
    packageFilter === "all"
      ? config.packages
      : config.packages.filter((p) => p.category === packageFilter);

  const formattedPreferredDay = (() => {
    if (dayOption === "today") return "Today";
    if (dayOption === "tomorrow") return "Tomorrow";
    if (customDate) {
      const parsed = new Date(`${customDate}T00:00:00`);
      if (!Number.isNaN(parsed.getTime())) {
        return parsed.toLocaleDateString("en-LK", {
          weekday: "short",
          day: "numeric",
          month: "short",
        });
      }
      return customDate;
    }
    return "Custom date";
  })();

  const formattedPlate = plateNumber.trim().toUpperCase();

  const whatsappUrl = buildWhatsAppBookingUrl({
    brandName: config.brand.shortName,
    whatsappNumber: config.contact.whatsappNumber,
    vehicleLabel: activeVehicle.label,
    packageName: activePackage.name,
    packagePrice,
    addonNames: selectedAddons.map((a) => a.name),
    totalPrice,
    totalMins,
    preferredDay: formattedPreferredDay,
    preferredTime: selectedTimeSlot,
    customerName: customerName.trim() || "Walk-in Guest",
    plateNumber,
  });

  const toggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  return (
    <section
      id="wash-builder"
      className="scroll-mt-20 border-b border-[var(--hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-normal text-[var(--text-muted)]">
              Wash builder &amp; bay estimator
            </p>
            <h2 className="mt-2 text-2xl font-medium leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
              Build your wash in four steps
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)] sm:text-base">
              Check the exact LKR total and bay time, then send your job ticket
              straight to our WhatsApp desk.
            </p>
          </div>
        </Reveal>

        {/* Mobile Sticky Live Estimate Bar (sits flush below 64px Navbar) */}
        <div
          className="sticky top-16 z-30 -mx-4 mt-6 flex items-center justify-between gap-3 border-y border-[var(--hairline)] px-4 py-3 backdrop-blur-md lg:hidden"
          style={{
            backgroundColor: "color-mix(in srgb, var(--bg) 94%, transparent)",
          }}
        >
          <div className="min-w-0">
            <p className="truncate text-xs text-[var(--text-muted)]">
              {activeVehicle.shortLabel} · {activePackage.name}
            </p>
            <p className="mt-0.5 font-mono text-base font-medium tabular-nums text-[var(--text-primary)]">
              {formatLKR(totalPrice)}{" "}
              <span className="text-xs font-normal text-[var(--text-muted)]">
                ~{totalMins} mins
              </span>
            </p>
          </div>
          <a
            href="#builder-summary"
            className="inline-flex h-8 shrink-0 items-center px-3 text-xs font-medium transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]"
            style={{
              backgroundColor: "var(--surface-raised)",
              color: "var(--text-primary)",
              border: "1px solid var(--hairline-strong)",
              borderRadius: "var(--radius-control)",
            }}
          >
            View ticket
          </a>
        </div>

        {/* Builder Grid: Left Structured Steps, Right Sticky Bay Job Ticket */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-10 lg:col-span-7 xl:col-span-8">
            {/* STEP 01: Vehicle Type */}
            <Reveal>
              <div className="border-t border-[var(--hairline)] pt-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-muted)]">
                    01
                  </span>
                  <div>
                    <h3 className="text-base font-medium text-[var(--text-primary)] sm:text-lg">
                      Select vehicle type
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      Package LKR rates adjust automatically
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {config.vehicles.map((vehicle) => {
                    const Icon = VEHICLE_ICONS[vehicle.id];
                    const isSelected = vehicle.id === selectedVehicle;
                    return (
                      <button
                        key={vehicle.id}
                        type="button"
                        onClick={() => onChangeVehicle(vehicle.id)}
                        className="flex flex-col items-start border p-4 text-left transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                        style={{
                          borderColor: isSelected
                            ? "var(--accent-border)"
                            : "var(--hairline)",
                          backgroundColor: isSelected
                            ? "var(--surface-raised)"
                            : "var(--surface)",
                          borderRadius: "var(--radius-control)",
                          boxShadow: isSelected
                            ? "var(--top-highlight)"
                            : "var(--shadow-card)",
                        }}
                      >
                        <div className="flex w-full items-center justify-between">
                          <Icon
                            className="h-[18px] w-[18px]"
                            strokeWidth={1.5}
                            style={{
                              color: isSelected
                                ? "var(--text-primary)"
                                : "var(--text-muted)",
                            }}
                          />
                          <span className="relative flex h-2 w-2 items-center justify-center">
                            {isSelected && (
                              <motion.span
                                layoutId="builder-vehicle-dot"
                                transition={{
                                  duration: STUDIO_DURATION.fast,
                                  ease: STUDIO_EASE,
                                }}
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: "var(--primary)" }}
                                aria-hidden="true"
                              />
                            )}
                          </span>
                        </div>
                        <span className="mt-3 text-sm font-medium text-[var(--text-primary)]">
                          {vehicle.label}
                        </span>
                        <span className="mt-1 line-clamp-2 text-xs leading-4 text-[var(--text-muted)]">
                          {vehicle.examples}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* STEP 02: Core Package */}
            <Reveal delay={0.04}>
              <div className="border-t border-[var(--hairline)] pt-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-muted)]">
                    02
                  </span>
                  <div>
                    <h3 className="text-base font-medium text-[var(--text-primary)] sm:text-lg">
                      Choose core package
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      Rates shown for{" "}
                      <span className="text-[var(--text-secondary)]">
                        {activeVehicle.label}
                      </span>
                    </p>
                  </div>
                </div>

                {/* Quiet Category Filter Bar */}
                <div className="flex flex-wrap gap-1.5">
                  {PACKAGE_FILTERS.map((filter) => {
                    const isActive = packageFilter === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        onClick={() => onChangePackageFilter(filter.id)}
                        className="h-8 border px-3 text-xs font-medium transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                        style={{
                          borderColor: isActive
                            ? "var(--hairline-strong)"
                            : "var(--hairline)",
                          backgroundColor: isActive
                            ? "var(--surface-raised)"
                            : "transparent",
                          color: isActive
                            ? "var(--text-primary)"
                            : "var(--text-muted)",
                          borderRadius: "var(--radius-chip)",
                        }}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {visiblePackages.map((pkg) => {
                  const isSelected = pkg.id === activePackage.id;
                  const price = pkg.prices[selectedVehicle];
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => onChangePackage(pkg.id)}
                      className="flex flex-col justify-between border p-4 text-left transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                      style={{
                        borderColor: isSelected
                          ? "var(--accent-border)"
                          : "var(--hairline)",
                        backgroundColor: isSelected
                          ? "var(--surface-raised)"
                          : "var(--surface)",
                        borderRadius: "var(--radius-control)",
                        boxShadow: isSelected
                          ? "var(--top-highlight)"
                          : "var(--shadow-card)",
                      }}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <span className="block text-xs font-normal capitalize text-[var(--text-muted)]">
                              {pkg.category}
                            </span>
                            <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)] sm:text-base">
                              {pkg.name}
                            </p>
                          </div>
                          <span
                            className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border"
                            style={{
                              borderColor: isSelected
                                ? "var(--primary)"
                                : "var(--hairline-strong)",
                              backgroundColor: isSelected
                                ? "var(--primary)"
                                : "transparent",
                              color: "var(--primary-fg)",
                            }}
                          >
                            {isSelected && (
                              <Check className="h-3 w-3" strokeWidth={2} />
                            )}
                          </span>
                        </div>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-[var(--text-secondary)]">
                          {pkg.tagline}
                        </p>
                      </div>

                      <div className="mt-4 flex items-baseline justify-between border-t border-[var(--hairline)] pt-3">
                        <span className="font-mono text-sm font-medium tabular-nums text-[var(--text-primary)] sm:text-base">
                          {formatLKR(price)}
                        </span>
                        <span className="font-mono text-xs font-normal tabular-nums text-[var(--text-muted)]">
                          ~{formatDuration(pkg.durationMins)}
                        </span>
                      </div>
                    </button>
                  );
                })}
                </div>
              </div>
            </Reveal>

            {/* STEP 03: Optional Add-Ons */}
            <Reveal delay={0.04}>
              <div className="border-t border-[var(--hairline)] pt-6">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-muted)]">
                  03
                </span>
                <div>
                  <h3 className="text-base font-medium text-[var(--text-primary)] sm:text-lg">
                    Optional add-ons
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    Select any extras to include on your job ticket
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {config.addons.map((addon) => {
                  const isChecked = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={isChecked}
                      className="flex items-start justify-between gap-3 border p-4 text-left transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                      style={{
                        borderColor: isChecked
                          ? "var(--accent-border)"
                          : "var(--hairline)",
                        backgroundColor: isChecked
                          ? "var(--surface-raised)"
                          : "var(--surface)",
                        borderRadius: "var(--radius-control)",
                        boxShadow: "var(--shadow-card)",
                      }}
                    >
                      <div className="min-w-0">
                        <span className="block text-sm font-medium text-[var(--text-primary)]">
                          {addon.name}
                        </span>
                        <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">
                          {addon.description}
                        </p>
                        <p className="mt-2 font-mono text-xs tabular-nums text-[var(--text-primary)]">
                          + {formatLKR(addon.price)}{" "}
                          <span className="text-[var(--text-muted)]">
                            · +{addon.durationMins}m
                          </span>
                        </p>
                      </div>

                      <span
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors duration-150"
                        style={{
                          borderColor: isChecked
                            ? "var(--primary)"
                            : "var(--hairline-strong)",
                          backgroundColor: isChecked
                            ? "var(--primary)"
                            : "transparent",
                          color: isChecked
                            ? "var(--primary-fg)"
                            : "var(--text-muted)",
                          borderRadius: "var(--radius-chip)",
                        }}
                      >
                        {isChecked ? (
                          <Check className="h-3.5 w-3.5" strokeWidth={2} />
                        ) : (
                          <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                        )}
                      </span>
                    </button>
                  );
                })}
                </div>
              </div>
            </Reveal>

            {/* STEP 04: Preferred Day, Time & Vehicle Details */}
            <Reveal delay={0.04}>
              <div className="border-t border-[var(--hairline)] pt-6">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-muted)]">
                  04
                </span>
                <div>
                  <h3 className="text-base font-medium text-[var(--text-primary)] sm:text-lg">
                    Preferred slot &amp; vehicle details
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    Open daily{" "}
                    <span className="font-mono tabular-nums">
                      {config.location.hoursDisplay}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-6">
                {/* Preferred Day */}
                <div>
                  <span className="mb-2 block text-xs font-medium text-[var(--text-secondary)]">
                    Preferred day
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: "today", label: "Today" },
                        { id: "tomorrow", label: "Tomorrow" },
                        { id: "custom", label: "Pick date" },
                      ] as const
                    ).map((opt) => {
                      const isSelected = dayOption === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectDayOption(opt.id)}
                          className="relative h-10 border px-3 text-sm font-medium transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                          style={{
                            borderColor: isSelected
                              ? "transparent"
                              : "var(--hairline)",
                            backgroundColor: isSelected
                              ? "transparent"
                              : "var(--surface)",
                            color: isSelected
                              ? "var(--text-primary)"
                              : "var(--text-muted)",
                            borderRadius: "var(--radius-control)",
                          }}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="builder-day-pill"
                              transition={{
                                duration: STUDIO_DURATION.fast,
                                ease: STUDIO_EASE,
                              }}
                              className="absolute inset-0 border bg-[var(--surface-raised)]"
                              style={{
                                borderColor: "var(--accent-border)",
                                borderRadius: "var(--radius-control)",
                                boxShadow: "var(--top-highlight)",
                              }}
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {dayOption === "custom" && (
                    <div className="mt-3">
                      <input
                        type="date"
                        min={minDate || undefined}
                        value={customDate}
                        onChange={(e) => setCustomDate(e.target.value)}
                        aria-label="Choose preferred date"
                        className="h-10 w-full border border-[var(--hairline-strong)] bg-[var(--surface)] px-3 font-mono text-sm tabular-nums text-[var(--text-primary)] focus:border-[var(--primary)] focus:outline-none sm:max-w-xs"
                        style={{ borderRadius: "var(--radius-control)" }}
                      />
                    </div>
                  )}
                </div>

                {/* Preferred Time Slot */}
                <div>
                  <span className="mb-2 block text-xs font-medium text-[var(--text-secondary)]">
                    Preferred time
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {config.timeSlots.map((slot) => {
                      const isSelected = selectedTimeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTimeSlot(slot)}
                          className="h-10 border px-3 font-mono text-xs font-medium tabular-nums transition-[background-color,border-color,color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] sm:text-sm"
                          style={{
                            borderColor: isSelected
                              ? "var(--accent-border)"
                              : "var(--hairline)",
                            backgroundColor: isSelected
                              ? "var(--surface-raised)"
                              : "var(--surface)",
                            color: isSelected
                              ? "var(--text-primary)"
                              : "var(--text-muted)",
                            borderRadius: "var(--radius-control)",
                            boxShadow: isSelected
                              ? "var(--top-highlight)"
                              : undefined,
                          }}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Customer Name & Optional Vehicle Plate */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="wash-customer-name"
                      className="mb-2 block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Your name
                    </label>
                    <input
                      id="wash-customer-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={
                        config.bookingPlaceholders?.name ?? "Your full name"
                      }
                      autoComplete="name"
                      className="h-10 w-full border border-[var(--hairline-strong)] bg-[var(--surface)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-[var(--primary)] focus:outline-none"
                      style={{ borderRadius: "var(--radius-control)" }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="wash-vehicle-plate"
                      className="mb-2 block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Vehicle plate{" "}
                      <span className="font-normal text-[var(--text-muted)]">
                        (optional)
                      </span>
                    </label>
                    <input
                      id="wash-vehicle-plate"
                      type="text"
                      value={plateNumber}
                      onChange={(e) => setPlateNumber(e.target.value)}
                      placeholder={
                        config.bookingPlaceholders?.plate ?? "ABC-1234"
                      }
                      className="h-10 w-full border border-[var(--hairline-strong)] bg-[var(--surface)] px-3 font-mono text-sm uppercase tabular-nums text-[var(--text-primary)] placeholder:normal-case placeholder:text-[var(--text-muted)]/60 focus:border-[var(--primary)] focus:outline-none"
                      style={{ borderRadius: "var(--radius-control)" }}
                    />
                  </div>
                </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT COLUMN: Printed Bay Job Ticket (Sticky Live Summary) */}
          <aside
            id="builder-summary"
            className="scroll-mt-24 lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4"
          >
            <Reveal delay={0.08}>
              <div
              className="relative overflow-hidden border border-[var(--hairline-strong)] bg-[var(--surface)] p-6"
              style={{
                borderRadius: "var(--radius-panel)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              {/* Subtle top workshop ticket accent edge */}
              <div
                className="absolute inset-x-0 top-0 h-0.5"
                style={{ backgroundColor: "var(--primary)" }}
                aria-hidden="true"
              />

              {/* Ticket Header */}
              <div className="flex items-baseline justify-between gap-2 pb-4">
                <div>
                  <h3 className="text-base font-medium text-[var(--text-primary)]">
                    Bay job ticket
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {config.brand.shortName} · {config.location.addressLine}
                  </p>
                </div>
                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  Est. quote
                </span>
              </div>

              {/* Ticket Spec Rows */}
              <dl className="space-y-3 border-t border-dashed border-[var(--hairline-strong)] py-4 text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-[var(--text-muted)]">Vehicle</dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    {activeVehicle.label}
                  </dd>
                </div>

                {formattedPlate && (
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-[var(--text-muted)]">Plate</dt>
                    <dd className="font-mono text-xs font-medium tabular-nums text-[var(--text-primary)]">
                      {formattedPlate}
                    </dd>
                  </div>
                )}

                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-[var(--text-muted)]">Slot</dt>
                  <dd className="font-mono text-xs font-medium tabular-nums text-[var(--text-primary)]">
                    {formattedPreferredDay}, {selectedTimeSlot}
                  </dd>
                </div>
              </dl>

              {/* Line Items Ledger */}
              <div className="space-y-2.5 border-t border-dashed border-[var(--hairline-strong)] py-4 text-sm">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[var(--text-primary)]">
                    {activePackage.name}
                  </span>
                  <span className="shrink-0 font-mono text-xs font-medium tabular-nums text-[var(--text-primary)]">
                    {formatLKR(packagePrice)}
                  </span>
                </div>

                {selectedAddons.length === 0 ? (
                  <div className="flex items-baseline justify-between gap-3 text-xs text-[var(--text-muted)]">
                    <span>Add-ons</span>
                    <span className="font-mono tabular-nums">None</span>
                  </div>
                ) : (
                  selectedAddons.map((addon) => (
                    <div
                      key={addon.id}
                      className="flex items-baseline justify-between gap-3 text-xs text-[var(--text-secondary)]"
                    >
                      <span>{addon.name}</span>
                      <span className="shrink-0 font-mono tabular-nums text-[var(--text-primary)]">
                        + {formatLKR(addon.price)}
                      </span>
                    </div>
                  ))
                )}
              </div>

              {/* Estimated Total & Bay Duration */}
              <div className="border-t border-[var(--hairline-strong)] pt-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-[var(--text-secondary)]">
                    Estimated total
                  </span>
                  <span className="font-mono text-2xl font-medium leading-none tabular-nums text-[var(--text-primary)]">
                    {formatLKR(totalPrice)}
                  </span>
                </div>
                <div className="mt-2 flex items-baseline justify-between gap-2 text-xs text-[var(--text-muted)]">
                  <span>Estimated bay time</span>
                  <span className="font-mono tabular-nums text-[var(--text-secondary)]">
                    ~{totalMins} mins ({formatDuration(totalMins)})
                  </span>
                </div>
              </div>

              {/* Primary WhatsApp Priority Request Action */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex h-12 w-full items-center justify-center gap-2 px-4 text-center text-sm font-medium transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                style={{
                  backgroundColor: "var(--primary)",
                  color: "var(--primary-fg)",
                  borderRadius: "var(--radius-control)",
                  boxShadow: "var(--top-highlight)",
                }}
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>Send priority request via WhatsApp</span>
              </a>

              {/* Helper Note */}
              <div className="mt-4 flex items-start gap-2 text-xs leading-5 text-[var(--text-muted)]">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0"
                  strokeWidth={1.5}
                  style={{ color: "var(--positive)" }}
                />
                <p>
                  No prepayment needed—we confirm bay availability on WhatsApp
                  so walk-ins never clash.
                </p>
              </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </div>
    </section>
  );
}

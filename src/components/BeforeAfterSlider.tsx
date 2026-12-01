"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MoveHorizontal, X } from "lucide-react";
import type { ClientConfig, GalleryItem } from "@/types/clientConfig";
import { STUDIO_DURATION, STUDIO_EASE } from "@/lib/motion";
import { Reveal } from "@/components/Reveal";

interface BeforeAfterSliderProps {
  config: ClientConfig;
}

export function BeforeAfterSlider({ config }: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const showBeforeAfter = config.features.enableBeforeAfter;
  const showGallery =
    config.features.enableGallery && config.gallery.length > 0;

  if (!showBeforeAfter && !showGallery) {
    return null;
  }

  const updatePositionFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPct));
    setSliderPos(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      id="results"
      className="scroll-mt-20 border-b border-[var(--hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Before / After Paint Correction Comparison */}
        {showBeforeAfter && (
          <div>
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-sm font-normal text-[var(--text-muted)]">
                  Detailing proof
                </p>
                <h2 className="mt-2 text-2xl font-medium leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
                  {config.beforeAfter.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)] sm:text-base">
                  {config.beforeAfter.subtitle}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div
                className="mt-8 overflow-hidden border border-[var(--hairline-strong)] bg-[var(--surface)]"
              style={{
                borderRadius: "var(--radius-panel)",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <div
                ref={containerRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative aspect-[16/10] w-full cursor-ew-resize touch-none select-none overflow-hidden sm:aspect-[16/8]"
              >
                {/* AFTER Image (Full Base Layer) */}
                <Image
                  src={config.beforeAfter.afterImage}
                  alt={config.beforeAfter.afterLabel}
                  fill
                  sizes="(max-width: 768px) 100vw, 1152px"
                  className="pointer-events-none object-cover"
                  draggable={false}
                />

                {/* BEFORE Image (Clipped Overlay Layer) */}
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{
                    clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
                  }}
                >
                  <Image
                    src={config.beforeAfter.beforeImage}
                    alt={config.beforeAfter.beforeLabel}
                    fill
                    sizes="(max-width: 768px) 100vw, 1152px"
                    className="object-cover brightness-[0.82] contrast-[0.9] saturate-[0.65]"
                    draggable={false}
                  />
                </div>

                {/* Quiet Corner Labels */}
                <span
                  className="pointer-events-none absolute left-3 top-3 border border-white/15 bg-black/75 px-2.5 py-1 text-xs font-medium text-zinc-200 backdrop-blur-sm sm:left-4 sm:top-4"
                  style={{ borderRadius: "var(--radius-chip)" }}
                >
                  {config.beforeAfter.beforeLabel}
                </span>
                <span
                  className="pointer-events-none absolute right-3 top-3 border border-white/15 bg-black/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm sm:right-4 sm:top-4"
                  style={{ borderRadius: "var(--radius-chip)" }}
                >
                  {config.beforeAfter.afterLabel}
                </span>

                {/* Vertical Divider & Crisp Handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 w-px bg-white/90"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div
                    className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/90"
                    style={{
                      backgroundColor: "var(--primary)",
                      color: "var(--primary-fg)",
                    }}
                  >
                    <MoveHorizontal className="h-4 w-4" strokeWidth={1.5} />
                  </div>
                </div>

                {/* Accessible Keyboard Slider */}
                <input
                  type="range"
                  min={4}
                  max={96}
                  value={Math.round(sliderPos)}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label="Compare before and after detailing result"
                  className="sr-only"
                />
              </div>

              {/* Caption Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hairline)] px-4 py-3 text-xs sm:px-6">
                <span className="font-mono tabular-nums text-[var(--text-primary)]">
                  {config.beforeAfter.caption}
                </span>
                <span className="text-[var(--text-muted)]">
                  {config.beforeAfter.vehicleLabel} · Drag divider to compare
                </span>
              </div>
              </div>
            </Reveal>
          </div>
        )}

        {/* 6-Image Studio Gallery Grid */}
        {showGallery && (
          <div className={showBeforeAfter ? "mt-16" : ""}>
            <Reveal>
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="text-sm font-normal text-[var(--text-muted)]">
                    Recent work
                  </p>
                  <h3 className="mt-1 text-xl font-medium tracking-[-0.015em] text-[var(--text-primary)] sm:text-2xl">
                    From the {config.brand.shortName} bays
                  </h3>
                </div>
                <p className="text-xs text-[var(--text-muted)]">
                  Select any frame to inspect finish
                </p>
              </div>
            </Reveal>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {config.gallery.slice(0, 6).map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.04}>
                  <button
                    type="button"
                    onClick={() => setActivePhoto(item)}
                    className="group relative aspect-[4/3] w-full overflow-hidden border border-[var(--hairline)] bg-[var(--surface)] text-left transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--hairline-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
                    style={{ borderRadius: "var(--radius-control)" }}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-3">
                      <span className="block text-xs font-normal text-zinc-300">
                        {item.category}
                      </span>
                      <span className="mt-0.5 block truncate text-sm font-medium text-white">
                        {item.title}
                      </span>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Dialog */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: STUDIO_DURATION.fast, ease: STUDIO_EASE }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: STUDIO_DURATION.fast, ease: STUDIO_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden border border-white/15 bg-zinc-950"
              style={{
                borderRadius: "var(--radius-panel)",
                boxShadow: "var(--shadow-float)",
              }}
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo preview"
                className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center border border-white/15 bg-black/75 text-white transition-colors duration-150 hover:bg-black"
                style={{ borderRadius: "var(--radius-control)" }}
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-4 py-3 text-sm text-white">
                <span className="font-medium">{activePhoto.title}</span>
                <span className="text-xs text-zinc-400">
                  {activePhoto.category}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import type { ClientConfig } from "@/types/clientConfig";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

interface HeroProps {
  config: ClientConfig;
}

export function Hero({ config }: HeroProps) {
  const primaryHref = config.features.enableBookingBuilder
    ? "#wash-builder"
    : buildGeneralWhatsAppUrl(
        config.contact.whatsappNumber,
        config.brand.shortName
      );
  const primaryExternal = !config.features.enableBookingBuilder;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[var(--hairline)] bg-zinc-950"
    >
      {/* Full-bleed Studio Automotive Scene */}
      <div className="absolute inset-0">
        <Image
          src={config.hero.imageUrl}
          alt={config.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(10, 10, 11, 0.92) 0%, rgba(10, 10, 11, 0.78) 46%, rgba(10, 10, 11, 0.34) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{
            background:
              "linear-gradient(to top, rgba(10, 10, 11, 0.88) 0%, transparent 100%)",
          }}
        />
      </div>

      {/* Composed First Screen */}
      <div className="relative mx-auto flex min-h-[540px] max-w-6xl flex-col justify-between px-4 pb-8 pt-12 sm:px-6 sm:pb-10 sm:pt-20 lg:min-h-[620px] lg:pt-24">
        <div className="max-w-xl">
          {/* Quiet Rating Reference Line (No Pill Badge) */}
          <a
            href="#reviews"
            className="inline-flex items-center gap-2 text-sm text-zinc-300 transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-white"
          >
            <span className="inline-flex items-center gap-1 font-mono font-medium tabular-nums text-white">
              {config.rating.score.toFixed(1)}
              <Star
                className="h-4 w-4 fill-amber-400 text-amber-400"
                strokeWidth={1.5}
              />
            </span>
            <span className="text-zinc-500">/</span>
            <span>
              <span className="font-mono tabular-nums">
                {config.rating.reviewCount}
              </span>{" "}
              {config.rating.label}
            </span>
          </a>

          {/* Headline */}
          <h1 className="mt-4 text-4xl font-medium leading-[1.06] tracking-[-0.025em] text-white sm:text-5xl lg:text-[56px]">
            {config.hero.headline}{" "}
            <span className="text-zinc-300">{config.hero.headlineAccent}</span>
          </h1>

          {/* Subcopy */}
          <p className="mt-4 max-w-lg text-base font-normal leading-7 text-zinc-300 sm:text-lg">
            {config.hero.subcopy}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={primaryHref}
              target={primaryExternal ? "_blank" : undefined}
              rel={primaryExternal ? "noopener noreferrer" : undefined}
              className="inline-flex h-12 w-full items-center justify-center gap-2 px-5 text-sm font-medium transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)] sm:w-auto"
              style={{
                backgroundColor: "var(--primary)",
                color: "var(--primary-fg)",
                borderRadius: "var(--radius-control)",
                boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.14)",
              }}
            >
              <span>
                {config.features.enableBookingBuilder
                  ? "Build your wash"
                  : "Request slot on WhatsApp"}
              </span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </a>

            <a
              href="#packages"
              className="inline-flex h-12 w-full items-center justify-center border border-white/20 bg-white/10 px-5 text-sm font-medium text-white backdrop-blur-sm transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/15 active:scale-[0.98] sm:w-auto"
              style={{ borderRadius: "var(--radius-control)" }}
            >
              View packages
            </a>
          </div>
        </div>

        {/* Single Composed Operational Ledger Strip */}
        <div className="mt-12 border-t border-white/15 pt-6 lg:mt-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            {/* Hours, Walk-in Status & Road */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-300">
              <span className="inline-flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full bg-emerald-400"
                  aria-hidden="true"
                />
                <span className="text-white">{config.location.walkInsNote}</span>
              </span>
              <span className="font-mono text-xs tabular-nums text-zinc-300 sm:text-sm">
                Daily {config.location.hoursDisplay}
              </span>
              <span className="text-zinc-400">{config.location.addressLine}</span>
            </div>

            {/* Studio Operational Figures */}
            <dl className="grid grid-cols-3 gap-6 border-t border-white/10 pt-4 lg:border-t-0 lg:pt-0">
              {config.hero.stats.map((stat) => (
                <div key={stat.label} className="min-w-0">
                  <dt className="text-xs font-normal text-zinc-400">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-mono text-base font-medium tabular-nums text-white sm:text-lg">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

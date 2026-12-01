import {
  Award,
  Clock,
  Coffee,
  Droplets,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";
import type { ClientConfig, HighlightIconName } from "@/types/clientConfig";
import { Reveal } from "@/components/Reveal";

interface HighlightsSectionProps {
  config: ClientConfig;
}

const ICON_MAP: Record<HighlightIconName, typeof Droplets> = {
  droplets: Droplets,
  award: Award,
  coffee: Coffee,
  tag: Tag,
  shield: ShieldCheck,
  clock: Clock,
  sparkles: Sparkles,
};

export function HighlightsSection({ config }: HighlightsSectionProps) {
  return (
    <section className="border-b border-[var(--hairline)] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="max-w-xl">
            <p className="text-sm font-normal text-[var(--text-muted)]">
              Bay standards at {config.brand.shortName}
            </p>
            <h2 className="mt-2 text-2xl font-medium leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl">
              How every vehicle is handled on our floor
            </h2>
          </div>
        </Reveal>

        {/* Hairline-divided Workshop Spec Strip */}
        <div className="mt-10 grid grid-cols-1 border-t border-[var(--hairline)] sm:grid-cols-2 lg:grid-cols-4">
          {config.highlights.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] ?? ShieldCheck;
            const indexLabel = String(idx + 1).padStart(2, "0");

            return (
              <Reveal
                key={item.id}
                delay={idx * 0.05}
                className="flex flex-col border-b border-[var(--hairline)] py-6 sm:odd:pr-6 sm:even:border-l sm:even:pl-6 lg:border-b-0 lg:border-l lg:px-6 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-normal tabular-nums text-[var(--text-muted)]">
                    {indexLabel}
                  </span>
                  <Icon
                    className="h-4 w-4 text-[var(--text-muted)]"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="mt-4 text-base font-medium text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

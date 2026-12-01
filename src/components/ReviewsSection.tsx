import { ExternalLink, Star } from "lucide-react";
import type { ClientConfig } from "@/types/clientConfig";
import { Reveal } from "@/components/Reveal";

interface ReviewsSectionProps {
  config: ClientConfig;
}

export function ReviewsSection({ config }: ReviewsSectionProps) {
  return (
    <section
      id="reviews"
      className="scroll-mt-20 border-b border-[var(--hairline)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Rating Summary Header */}
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-normal text-[var(--text-muted)]">
              Customer feedback
            </p>
            <h2 className="mt-2 text-2xl font-medium leading-tight tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
              What local drivers say
            </h2>
          </div>

          {/* Quiet Rating Summary Block */}
          <div
            className="flex items-center gap-4 border border-[var(--hairline)] bg-[var(--surface)] px-4 py-3"
            style={{
              borderRadius: "var(--radius-panel)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <div>
              <div className="flex items-baseline gap-1">
                <span className="font-mono text-2xl font-medium leading-none tabular-nums text-[var(--text-primary)]">
                  {config.rating.score.toFixed(1)}
                </span>
                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  / 5.0
                </span>
              </div>
              <div
                className="mt-1.5 flex items-center gap-0.5"
                aria-label={`${config.rating.score} out of 5 stars`}
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    strokeWidth={1.5}
                    className={`h-3.5 w-3.5 ${
                      idx < Math.round(config.rating.score)
                        ? "fill-amber-400 text-amber-400"
                        : "text-[var(--hairline-strong)]"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="border-l border-[var(--hairline)] pl-4">
              <p className="font-mono text-xs font-medium tabular-nums text-[var(--text-primary)]">
                {config.rating.reviewCount} {config.rating.label}
              </p>
              {config.rating.googleReviewsUrl && (
                <a
                  href={config.rating.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-xs font-normal text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
                >
                  <span>Read on Google</span>
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              )}
            </div>
          </div>
          </div>
        </Reveal>

        {/* Review Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {config.reviews.map((review, idx) => (
            <Reveal key={review.id} delay={idx * 0.05} className="flex">
              <article
                className="flex w-full flex-col justify-between border border-[var(--hairline)] bg-[var(--surface)] p-5"
                style={{
                  borderRadius: "var(--radius-panel)",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${review.rating} stars`}
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          strokeWidth={1.5}
                          className={`h-3.5 w-3.5 ${
                            starIdx < review.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-[var(--hairline-strong)]"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                      {review.dateLabel}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-[var(--text-secondary)]">
                    &ldquo;{review.comment}&rdquo;
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--hairline)] pt-4">
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    {review.author}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    {review.vehicle}
                  </p>
                  <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
                    {review.serviceTag}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

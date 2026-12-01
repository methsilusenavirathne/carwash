import type { CSSProperties, ReactNode } from "react";
import type { ClientTheme } from "@/types/clientConfig";

interface ThemeProviderProps {
  theme: ClientTheme;
  children: ReactNode;
}

export function ThemeProvider({ theme, children }: ThemeProviderProps) {
  const isLight = theme.mode === "light";

  const themeVars = {
    "--primary": theme.primary,
    "--primary-fg": theme.primaryFg,
    "--bg": theme.bg,
    "--surface": theme.surface,
    "--text-primary": theme.textPrimary,
    "--text-muted": theme.textMuted,
    "--border": theme.border,
    "--radius": theme.radius,
    // Derived white-label workshop tokens (adapt automatically to any hex palette & light/dark mode)
    "--surface-raised": isLight
      ? "color-mix(in srgb, var(--text-primary) 4%, var(--surface))"
      : "color-mix(in srgb, var(--text-primary) 6%, var(--surface))",
    "--text-secondary": isLight
      ? "color-mix(in srgb, var(--text-primary) 72%, var(--bg))"
      : "color-mix(in srgb, var(--text-primary) 78%, var(--bg))",
    "--hairline": isLight
      ? "color-mix(in srgb, var(--text-primary) 10%, transparent)"
      : "color-mix(in srgb, var(--text-primary) 9%, transparent)",
    "--hairline-strong": isLight
      ? "color-mix(in srgb, var(--text-primary) 18%, transparent)"
      : "color-mix(in srgb, var(--text-primary) 16%, transparent)",
    "--accent-soft": isLight
      ? "color-mix(in srgb, var(--primary) 8%, transparent)"
      : "color-mix(in srgb, var(--primary) 12%, transparent)",
    "--accent-border": isLight
      ? "color-mix(in srgb, var(--primary) 40%, transparent)"
      : "color-mix(in srgb, var(--primary) 48%, transparent)",
    "--positive": isLight ? "#16a34a" : "#4cc38a",
    "--radius-panel": "var(--radius)",
    "--radius-control": "max(6px, calc(var(--radius) - 4px))",
    "--radius-chip": "max(4px, calc(var(--radius) - 8px))",
    "--shadow-card": isLight ? "0 1px 2px rgba(0, 0, 0, 0.05)" : "none",
    "--shadow-float": isLight
      ? "0 8px 24px rgba(0, 0, 0, 0.08)"
      : "0 12px 32px rgba(0, 0, 0, 0.45)",
    "--top-highlight": isLight
      ? "none"
      : "inset 0 1px 0 rgba(255, 255, 255, 0.08)",
  } as CSSProperties;

  return (
    <div
      data-theme={theme.mode}
      style={themeVars}
      className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)] selection:bg-[var(--primary)] selection:text-[var(--primary-fg)]"
    >
      {children}
    </div>
  );
}

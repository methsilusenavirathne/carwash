import type { ClientConfig } from "@/types/clientConfig";
import { snCarWashConfig } from "@/config/clients/sn-car-wash";

export const DEFAULT_CLIENT_SLUG =
  process.env.NEXT_PUBLIC_DEFAULT_CLIENT || "sn-car-wash";

/**
 * Central client registry.
 * To add a new Sri Lankan car wash demo in under 10 minutes:
 * 1. Copy `src/config/clients/sn-car-wash.ts` to `src/config/clients/<new-slug>.ts`
 * 2. Customize brand, theme hex codes, packages, LKR pricing, and contact details
 * 3. Import and register it in `CLIENT_REGISTRY` below
 */
const CLIENT_REGISTRY: Record<string, ClientConfig> = {
  [snCarWashConfig.slug]: snCarWashConfig,
};

export function getClientConfig(slug: string): ClientConfig | undefined {
  return CLIENT_REGISTRY[slug];
}

export function getAllClientSlugs(): string[] {
  return Object.keys(CLIENT_REGISTRY);
}

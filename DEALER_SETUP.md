# Adding a New Car Wash Dealer Demo (Under 10 Minutes)

This white-label template drives every brand's colors, metadata, packages, LKR pricing, WhatsApp message, and enabled sections from a single typed config file.

## Step 1 — Copy the Starter Blueprint
Duplicate `src/config/clients/_template.ts` to a new file named after the dealer's URL slug:

```bash
cp src/config/clients/_template.ts src/config/clients/<dealer-slug>.ts
```

Update the exported constant name (e.g. `kandyAutoSpaConfig`) and customize:
- `slug` — matches the filename and URL path (`/<dealer-slug>`)
- `brand`, `contact` (`phoneDisplay`, `phoneHref`, `whatsappNumber`), `location`, and `seo`
- `theme` — pick `DARK_STUDIO_PRESET` (obsidian concrete) or `LIGHT_EXPRESS_PRESET` (bright printed workshop stock), then swap `primary` to the dealer's brand hex
- `packages` & `addons` — update LKR rates per vehicle size (`car`, `suv`, `van`, `bike`)
- `features` — toggle `enableBookingBuilder`, `enableBeforeAfter`, and `enableGallery` on or off (navigation and footer links adjust automatically)
- *(Optional)* Drop local `.webp` images into `public/clients/<dealer-slug>/` and point `brand.logoUrl`, `hero.imageUrl`, `beforeAfter`, and `gallery` to `/clients/<dealer-slug>/...`

## Step 2 — Register the Dealer
Open `src/config/registry.ts`, import the new config, and add it to `CLIENT_REGISTRY`:

```ts
import { kandyAutoSpaConfig } from "@/config/clients/kandy-auto-spa";

const CLIENT_REGISTRY: Record<string, ClientConfig> = {
  [snCarWashConfig.slug]: snCarWashConfig,
  [kandyAutoSpaConfig.slug]: kandyAutoSpaConfig,
};
```

*(Optional)* To make this dealer the default site served at `/`, set `NEXT_PUBLIC_DEFAULT_CLIENT=<dealer-slug>` in `.env.local` or your hosting dashboard.

## Step 3 — Verify & Preview
Run typechecking and start the dev server (or production build):

```bash
npx tsc --noEmit
npm run dev
```

Visit `http://localhost:3000/<dealer-slug>` to preview the fully themed site, dynamic SEO metadata, and pre-filled WhatsApp Priority Request flow.

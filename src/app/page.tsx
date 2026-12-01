import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEFAULT_CLIENT_SLUG, getClientConfig } from "@/config/registry";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ClientPageShell } from "@/components/ClientPageShell";

export function generateMetadata(): Metadata {
  const config = getClientConfig(DEFAULT_CLIENT_SLUG);
  if (!config) {
    return {
      title: "Car Wash & Auto Detailing",
    };
  }

  return {
    title: config.seo.title,
    description: config.seo.description,
    keywords: config.seo.keywords,
    openGraph: {
      title: config.seo.title,
      description: config.seo.description,
      type: "website",
      images: [
        {
          url: config.hero.imageUrl,
          alt: config.hero.imageAlt,
        },
      ],
    },
  };
}

export default function HomePage() {
  const config = getClientConfig(DEFAULT_CLIENT_SLUG);

  if (!config) {
    notFound();
  }

  return (
    <ThemeProvider theme={config.theme}>
      <ClientPageShell config={config} />
    </ThemeProvider>
  );
}

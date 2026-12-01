import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllClientSlugs, getClientConfig } from "@/config/registry";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ClientPageShell } from "@/components/ClientPageShell";

interface ClientPageProps {
  params: Promise<{ clientSlug: string }>;
}

export function generateStaticParams() {
  return getAllClientSlugs().map((clientSlug) => ({
    clientSlug,
  }));
}

export async function generateMetadata({
  params,
}: ClientPageProps): Promise<Metadata> {
  const { clientSlug } = await params;
  const config = getClientConfig(clientSlug);

  if (!config) {
    return {
      title: "Studio Not Found",
      description: "The requested car wash demo page could not be found.",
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

export default async function ClientDemoPage({ params }: ClientPageProps) {
  const { clientSlug } = await params;
  const config = getClientConfig(clientSlug);

  if (!config) {
    notFound();
  }

  return (
    <ThemeProvider theme={config.theme}>
      <ClientPageShell config={config} />
    </ThemeProvider>
  );
}

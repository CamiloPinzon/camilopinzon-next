import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PackagePage from "@/components/package-page/package-page";
import { getPackageContent, getPackageSlugs } from "@/lib/packages/package-content";

interface PageProps {
  params: Promise<{ lang: string; paquete: string }>;
}

export function generateStaticParams() {
  return ["en", "es"].flatMap((lang) =>
    getPackageSlugs().map((paquete) => ({ lang, paquete })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang, paquete } = await params;
  const content = getPackageContent(paquete, lang);
  if (!content) return {};

  const path = `servicios/${paquete}`;

  // openGraph y twitter reemplazan por completo los del layout (la combinación es
  // superficial), así que van completos: si no, la página heredaría la URL del inicio.
  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: {
      canonical: `/${lang}/${path}`,
      languages: { es: `/es/${path}`, en: `/en/${path}` },
    },
    openGraph: {
      type: "website",
      locale: lang === "es" ? "es_CO" : "en_US",
      url: `/${lang}/${path}`,
      title: content.metaTitle,
      description: content.metaDescription,
      siteName: "Camilo Pinzón",
      images: [
        { url: "/social/og-image.png", width: 1200, height: 630, alt: content.metaTitle },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.metaTitle,
      description: content.metaDescription,
      images: ["/social/twitter-card.png"],
      creator: "@CamiloPinzonDev",
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { lang, paquete } = await params;
  const content = getPackageContent(paquete, lang);
  if (!content) notFound();

  return <PackagePage lang={lang} slug={paquete} content={content} />;
}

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

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: {
      canonical: `/${lang}/${path}`,
      languages: { es: `/es/${path}`, en: `/en/${path}` },
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { lang, paquete } = await params;
  const content = getPackageContent(paquete, lang);
  if (!content) notFound();

  return <PackagePage lang={lang} slug={paquete} content={content} />;
}

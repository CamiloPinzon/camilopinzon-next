import type { Metadata } from "next";
import AgencyPage from "@/components/agency-page/agency-page";
import { getAgencyContent } from "@/lib/agencies/agency-content";
import { AGENCIES_PATH } from "@/lib/config/nav-links";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const content = getAgencyContent(lang);

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: {
      canonical: `/${lang}/${AGENCIES_PATH}`,
      languages: { es: `/es/${AGENCIES_PATH}`, en: `/en/${AGENCIES_PATH}` },
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  return <AgencyPage lang={lang} content={getAgencyContent(lang)} />;
}

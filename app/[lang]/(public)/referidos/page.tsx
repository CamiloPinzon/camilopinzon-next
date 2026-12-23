import type { Metadata } from "next";
import ReferralPage from "@/components/referral-page/referral-page";
import { getReferralContent } from "@/lib/referrals/referral-content";
import { REFERRALS_PATH } from "@/lib/config/nav-links";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const content = getReferralContent(lang);

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: {
      canonical: `/${lang}/${REFERRALS_PATH}`,
      languages: { es: `/es/${REFERRALS_PATH}`, en: `/en/${REFERRALS_PATH}` },
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  return <ReferralPage lang={lang} content={getReferralContent(lang)} />;
}

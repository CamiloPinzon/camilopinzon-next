import type { Metadata } from "next";
import PolicyDocument from "@/components/legal/policy-document";
import { getPrivacyContent } from "@/lib/legal/privacy-content";
import { PRIVACY_PATH, PRIVACY_POLICY_VERSION } from "@/lib/config/privacy";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const content = getPrivacyContent(lang);

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: {
      canonical: `/${lang}/${PRIVACY_PATH}`,
      languages: {
        es: `/es/${PRIVACY_PATH}`,
        en: `/en/${PRIVACY_PATH}`,
      },
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    <PolicyDocument
      content={getPrivacyContent(lang)}
      version={PRIVACY_POLICY_VERSION}
    />
  );
}

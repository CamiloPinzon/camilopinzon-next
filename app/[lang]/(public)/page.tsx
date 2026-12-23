import { Metadata } from "next";
import MainHero from "@/components/main-hero/main-hero";
import TechStack from "@/components/tech-stack/tech-stack";
import BlogHighlights from "@/components/blog-highlights/blog-highlights";
import Brands from "@/components/brands/brands";
import { getRecentPosts, getRecentNews } from "@/lib/firebase/server-queries";
import Services from "@/components/services/services";
// import Portfolio from "@/components/portfolio/portfolio"; // Casos de éxito: oculto temporalmente, ver CLAUDE.md
import HowWeWork from "@/components/how-we-work/how-we-work";
import News from "@/components/news/news";
import Contact from "@/components/contact/contact";

import { getTranslations } from "@/lib/i18n/translations";
import { buildHomeJsonLd } from "@/lib/seo/home-json-ld";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const t = getTranslations(lang);

  return {
    title: { absolute: t.seo.title },
    description: t.seo.description,
    keywords: t.seo.keywords,
    alternates: {
      canonical: `https://camilopinzon.dev/${lang}`,
      languages: {
        en: "https://camilopinzon.dev/en",
        es: "https://camilopinzon.dev/es",
      },
    },
    openGraph: {
      type: "website",
      title: t.seo.ogTitle,
      description: t.seo.ogDescription,
      url: `https://camilopinzon.dev/${lang}`,
      siteName: "Camilo Pinzón",
      locale: lang === "es" ? "es_CO" : "en_US",
      images: [
        {
          url: "/social/og-image.png",
          width: 1200,
          height: 630,
          alt: t.seo.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.seo.ogTitle,
      description: t.seo.ogDescription,
      images: ["/social/twitter-card.png"],
      creator: "@CamiloPinzonDev",
    },
  };
}

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const posts = await getRecentPosts(lang, 7);
  const newsList = await getRecentNews(lang, 3);

  const jsonLd = buildHomeJsonLd(lang);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MainHero lang={lang} />
      <Services lang={lang} />
      <HowWeWork lang={lang} />
      <Contact lang={lang} />
      {/* Casos de éxito: oculta temporalmente, ver CLAUDE.md. Se retomará con casos propios de camilopinzon.dev */}
      {/* <Portfolio lang={lang} /> */}
      <TechStack lang={lang} />
      <News newsList={newsList} lang={lang} />
      <BlogHighlights posts={posts} lang={lang} />
      <Brands lang={lang} />
    </main>
  );
}

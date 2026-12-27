import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations } from "@/lib/i18n/translations";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import WhatsAppLink from "@/components/whatsapp-link/whatsapp-link";
import { CONTACT_HASH } from "@/lib/config/nav-links";
import type { PackageContent } from "@/lib/packages/package-content";
import { buildPackageJsonLd } from "@/lib/seo/package-json-ld";
import styles from "./package-page.module.scss";

export default function PackagePage({
  lang,
  slug,
  content,
}: {
  lang: string;
  slug: string;
  content: PackageContent;
}) {
  const t = getTranslations(lang);
  const pkg = t.services.items.find((item) => item.slug === slug);
  if (!pkg) notFound();

  const whatsappUrl = getWhatsAppUrl(pkg.whatsappMessage);
  const cta = whatsappUrl ? (
    <WhatsAppLink
      className={styles.cta}
      href={whatsappUrl}
      location="package_page"
      packageSlug={slug}
      lang={lang}
      aria-label={pkg.ctaAria}
    >
      {pkg.cta}
    </WhatsAppLink>
  ) : (
    <Link className={styles.cta} href={`/${lang}/#${CONTACT_HASH}`}>
      {t.nav.contact}
    </Link>
  );

  const lists = [
    { id: "includes", title: t.packagePage.includesTitle, items: content.includes },
    { id: "excludes", title: t.packagePage.excludesTitle, items: content.excludes },
  ];

  const jsonLd = buildPackageJsonLd(lang, slug, content);

  return (
    <main className={styles.page}>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <article className={styles.article}>
        <Link className={styles.back} href={`/${lang}/#servicios`}>
          {t.packagePage.backLink}
        </Link>

        <header>
          <h1 className={styles.title}>{pkg.title}</h1>
          <p className={styles.lead}>{pkg.description}</p>
        </header>

        <section className={styles.summary} aria-label={t.packagePage.summaryLabel}>
          <dl className={styles.facts}>
            <div>
              <dt>{t.packagePage.priceLabel}</dt>
              <dd>
                <span className={styles.factMeta}>{t.services.fromLabel} </span>
                <span className={styles.factValue}>{pkg.price}</span>
                {pkg.priceSuffix && (
                  <span className={styles.factMeta}> {pkg.priceSuffix}</span>
                )}
              </dd>
            </div>
            <div>
              <dt>{pkg.termLabel}</dt>
              <dd className={styles.factValue}>{pkg.term}</dd>
            </div>
          </dl>
          <p className={styles.factMeta}>{content.payment}</p>
          {cta}
        </section>

        <section className={styles.section} aria-labelledby="problem-title">
          <h2 id="problem-title" className={styles.heading}>
            {t.packagePage.problemTitle}
          </h2>
          {content.problem.map((paragraph) => (
            <p key={paragraph} className={styles.text}>
              {paragraph}
            </p>
          ))}
        </section>

        <div className={styles.columns}>
          {lists.map((list) => (
            <section
              key={list.id}
              className={styles.section}
              aria-labelledby={`${list.id}-title`}
            >
              <h2 id={`${list.id}-title`} className={styles.heading}>
                {list.title}
              </h2>
              <ul className={styles.list}>
                {list.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {content.guarantee && (
          <section className={styles.guarantee} aria-labelledby="guarantee-title">
            <h2 id="guarantee-title" className={styles.heading}>
              {t.packagePage.guaranteeTitle}
            </h2>
            <p className={styles.text}>{content.guarantee}</p>
          </section>
        )}

        <section className={styles.section} aria-labelledby="faq-title">
          <h2 id="faq-title" className={styles.heading}>
            {t.blogPost.faqTitle}
          </h2>
          {content.faq.map((entry) => (
            <details key={entry.question} className={styles.faq}>
              <summary>{entry.question}</summary>
              <p className={styles.text}>{entry.answer}</p>
            </details>
          ))}
        </section>

        <section className={styles.closing} aria-labelledby="closing-title">
          <h2 id="closing-title" className={styles.heading}>
            {t.packagePage.closingTitle}
          </h2>
          <p className={styles.text}>{t.packagePage.closingText}</p>
          {cta}
        </section>
      </article>
    </main>
  );
}

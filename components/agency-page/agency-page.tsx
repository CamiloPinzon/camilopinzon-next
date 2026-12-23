import Link from "next/link";
import { getTranslations } from "@/lib/i18n/translations";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import WhatsAppLink from "@/components/whatsapp-link/whatsapp-link";
import { CONTACT_HASH, packageHref } from "@/lib/config/nav-links";
import type { AgencyContent } from "@/lib/agencies/agency-content";
// Misma plantilla visual que las páginas de paquete
import styles from "@/components/package-page/package-page.module.scss";
import agencyStyles from "./agency-page.module.scss";

export default function AgencyPage({
  lang,
  content,
}: {
  lang: string;
  content: AgencyContent;
}) {
  const t = getTranslations(lang);
  const whatsappUrl = getWhatsAppUrl(content.whatsappMessage);

  const cta = whatsappUrl ? (
    <WhatsAppLink
      className={styles.cta}
      href={whatsappUrl}
      location="agency_page"
      lang={lang}
      aria-label={content.ctaAria}
    >
      {content.cta}
    </WhatsAppLink>
  ) : (
    <Link className={styles.cta} href={`/${lang}/#${CONTACT_HASH}`}>
      {t.nav.contact}
    </Link>
  );

  return (
    <main className={styles.page}>
      <article className={styles.article}>
        <Link className={styles.back} href={`/${lang}`}>
          {content.backLink}
        </Link>

        <header>
          <h1 className={styles.title}>{content.title}</h1>
          <p className={styles.lead}>{content.lead}</p>
          {cta}
        </header>

        <section className={styles.section} aria-labelledby="steps-title">
          <h2 id="steps-title" className={styles.heading}>
            {content.stepsTitle}
          </h2>
          <ol className={styles.list}>
            {content.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className={styles.summary} aria-labelledby="packages-title">
          <h2 id="packages-title" className={styles.heading}>
            {content.packagesTitle}
          </h2>
          <ul className={agencyStyles.packages}>
            {t.services.items.map((pkg) => (
              <li key={pkg.slug}>
                <Link
                  className={agencyStyles.packageLink}
                  href={packageHref(lang, pkg.slug)}
                >
                  {pkg.title}
                </Link>
                <span className={styles.factMeta}>{pkg.term}</span>
              </li>
            ))}
          </ul>
          <p className={styles.factMeta}>{content.packagesNote}</p>
        </section>

        <section className={styles.section} aria-labelledby="rules-title">
          <h2 id="rules-title" className={styles.heading}>
            {content.rulesTitle}
          </h2>
          <ul className={styles.list}>
            {content.rules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </section>

        <section className={styles.guarantee} aria-labelledby="guarantee-title">
          <h2 id="guarantee-title" className={styles.heading}>
            {content.guaranteeTitle}
          </h2>
          <p className={styles.text}>{content.guarantee}</p>
        </section>

        <section className={styles.section} aria-labelledby="faq-title">
          <h2 id="faq-title" className={styles.heading}>
            {content.faqTitle}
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
            {content.closingTitle}
          </h2>
          <p className={styles.text}>{content.closingText}</p>
          {cta}
        </section>
      </article>
    </main>
  );
}

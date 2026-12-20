"use client";

import { useRef } from "react";
import { getTranslations } from "@/lib/i18n/translations";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { useReveal } from "@/lib/hooks/use-reveal";
import styles from "./services.module.scss";

function scrollToContact(): void {
  document
    .getElementById("contacto")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Services({ lang = "en" }: { lang?: string }) {
  const t = getTranslations(lang);
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);

  return (
    <section
      id="servicios"
      className={styles.section}
      aria-label={t.services.ariaLabel}
      ref={sectionRef}
    >
      <div className="section-wrapper">
        <header className="section-header" data-reveal>
          <h2 className="section-title">
            {t.services.title} <em>{t.services.titleEm}</em>
          </h2>
          <p className={styles.subtitle}>{t.services.subtitle}</p>
        </header>

        <ul className={styles.grid}>
          {t.services.items.map((pkg, i) => {
            const whatsappUrl = getWhatsAppUrl(pkg.whatsappMessage);
            return (
              <li
                key={pkg.title}
                className={styles.card}
                data-reveal
                style={{ "--reveal-delay": `${i * 0.1}s` } as React.CSSProperties}
              >
                <h3 className={styles.cardTitle}>{pkg.title}</h3>
                <p className={styles.cardDesc}>{pkg.description}</p>

                <p className={styles.price}>
                  <span className={styles.priceFrom}>{t.services.fromLabel}</span>
                  <span className={styles.priceValue}>{pkg.price}</span>
                  {pkg.priceSuffix && (
                    <span className={styles.priceSuffix}>{pkg.priceSuffix}</span>
                  )}
                </p>

                <p className={styles.term}>
                  <span className={styles.termLabel}>{pkg.termLabel}</span>
                  <span>{pkg.term}</span>
                </p>

                <p className={styles.note}>{pkg.note}</p>

                {whatsappUrl ? (
                  <a
                    className={styles.cta}
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={pkg.ctaAria}
                  >
                    {pkg.cta}
                  </a>
                ) : (
                  <button
                    type="button"
                    className={styles.cta}
                    onClick={scrollToContact}
                    aria-label={pkg.ctaAria}
                  >
                    {pkg.cta}
                  </button>
                )}
              </li>
            );
          })}
        </ul>

        <p className={styles.footnote}>{t.services.footnote}</p>
      </div>
    </section>
  );
}

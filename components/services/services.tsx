"use client";

import { useRef } from "react";
import Link from "next/link";
import { getTranslations } from "@/lib/i18n/translations";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { packageHref } from "@/lib/config/nav-links";
import WhatsAppLink from "@/components/whatsapp-link/whatsapp-link";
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

        {t.services.groups.map((group) => (
          <section
            key={group.id}
            id={group.id}
            className={styles.group}
            aria-labelledby={`${group.id}-titulo`}
          >
            <header className={styles.groupHeader} data-reveal>
              <h3 id={`${group.id}-titulo`} className={styles.groupTitle}>
                {group.title}
              </h3>
              <p className={styles.groupDesc}>{group.description}</p>
            </header>

            <ul className={styles.grid}>
              {t.services.items
              .filter((pkg) => pkg.line === group.id)
              .map((pkg, i) => {
                const whatsappUrl = getWhatsAppUrl(pkg.whatsappMessage);
                return (
                  <li
                    key={pkg.title}
                    className={styles.card}
                    data-reveal
                    style={{ "--reveal-delay": `${i * 0.1}s` } as React.CSSProperties}
                  >
                    <h4 className={styles.cardTitle}>{pkg.title}</h4>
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

                    <div className={styles.actions}>
                      <Link
                        className={styles.details}
                        href={packageHref(lang, pkg.slug)}
                        aria-label={`${t.services.detailsLabel}: ${pkg.title}`}
                        onClick={() =>
                          trackEvent("package_click", {
                            package: pkg.slug,
                            lang,
                            location: "card_details",
                          })
                        }
                      >
                        {t.services.detailsLabel} <span aria-hidden="true">→</span>
                      </Link>
                      {whatsappUrl ? (
                        <WhatsAppLink
                          className={styles.cta}
                          href={whatsappUrl}
                          location="package_card"
                          packageSlug={pkg.slug}
                          lang={lang}
                          aria-label={pkg.ctaAria}
                          onClick={() =>
                            trackEvent("package_click", {
                              package: pkg.slug,
                              lang,
                              location: "card_cta",
                            })
                          }
                        >
                          {pkg.cta}
                        </WhatsAppLink>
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
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <p className={styles.footnote}>{t.services.footnote}</p>
      </div>
    </section>
  );
}

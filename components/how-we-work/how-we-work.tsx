"use client";

import { useRef } from "react";
import Link from "next/link";
import { getTranslations } from "@/lib/i18n/translations";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import WhatsAppLink from "@/components/whatsapp-link/whatsapp-link";
import { useReveal } from "@/lib/hooks/use-reveal";
import styles from "./how-we-work.module.scss";

function scrollToContact(): void {
  document
    .getElementById("contacto")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function HowWeWork({ lang = "en" }: { lang?: string }) {
  const t = getTranslations(lang);
  const sectionRef = useRef<HTMLElement>(null);
  useReveal(sectionRef);
  const whatsappUrl = getWhatsAppUrl(t.hero.whatsappMessage);

  return (
    <section
      id="como-trabajamos"
      className={styles.section}
      aria-labelledby="como-trabajamos-titulo"
      ref={sectionRef}
    >
      <div className="section-wrapper">
        <header className="section-header" data-reveal>
          <h2 id="como-trabajamos-titulo" className="section-title">
            {t.howWeWork.title} <em>{t.howWeWork.titleEm}</em>
          </h2>
          <p className={styles.subtitle}>{t.howWeWork.subtitle}</p>
        </header>

        <ol className={styles.steps}>
          {t.howWeWork.steps.map((step, i) => (
            <li
              key={step.title}
              className={styles.step}
              data-reveal
              style={{ "--reveal-delay": `${i * 0.1}s` } as React.CSSProperties}
            >
              <span className={styles.number} aria-hidden="true">
                {i + 1}
              </span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepText}>{step.text}</p>
              {step.linkSlug && (
                <Link
                  className={styles.stepLink}
                  href={`/${lang}/servicios/${step.linkSlug}`}
                >
                  {step.linkLabel}
                </Link>
              )}
            </li>
          ))}
        </ol>

        <div className={styles.actions} data-reveal>
          {whatsappUrl ? (
            <WhatsAppLink
              className={styles.cta}
              href={whatsappUrl}
              location="how_we_work"
              lang={lang}
            >
              {t.hero.btnDiagnostic}
            </WhatsAppLink>
          ) : (
            <button
              type="button"
              className={styles.cta}
              onClick={scrollToContact}
            >
              {t.hero.btnDiagnostic}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import { Fragment, useRef } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { getTranslations } from "@/lib/i18n/translations";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { packageHref } from "@/lib/config/nav-links";
import { trackEvent } from "@/lib/analytics";
import WhatsAppLink from "@/components/whatsapp-link/whatsapp-link";
import styles from "./main-hero.module.scss";

function scrollToSection(id: string): void {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function MainHero({ lang }: { lang: string }) {
  const heroRef = useRef(null);
  const t = getTranslations(lang);
  const whatsappUrl = getWhatsAppUrl(t.hero.whatsappMessage);

  const headlineWords = [t.hero.headline1, t.hero.headlineEm, t.hero.headline2]
    .join(" ")
    .split(" ");

  return (
    <section
      id="inicio"
      className={styles.hero}
      ref={heroRef}
      aria-label={t.hero.profileLabel}
    >
      {/* Ambient background glows */}
      <div className={styles.glowBg}>
        <div className={styles.glow1} />
        <div className={styles.glow2} />
      </div>

      <div className={styles.manifesto}>
        <p className={styles.eyebrow}>{t.hero.eyebrow}</p>
        
        <h1 className={styles.headline}>
          {headlineWords.map((word, idx) => (
            <Fragment key={`${word}-${idx}`}>
              <span className={styles.wordContainer}>
                <span className={styles.wordMask}>
                  <span
                    className={styles.word}
                    style={{ "--word-index": idx } as CSSProperties}
                  >
                    {word}
                  </span>
                </span>
              </span>
              {idx < headlineWords.length - 1 && " "}
            </Fragment>
          ))}
        </h1>

        <p className={styles.subtext}>{t.hero.subtext}</p>

        <div className={styles.actions}>
          {whatsappUrl ? (
            <WhatsAppLink
              className={styles.btnPrimary}
              data-whatsapp-cta=""
              href={whatsappUrl}
              location="hero"
              lang={lang}
            >
              {t.hero.btnDiagnostic}
            </WhatsAppLink>
          ) : (
            <button
              type="button"
              className={styles.btnPrimary}
              onClick={() => scrollToSection("contacto")}
            >
              {t.hero.btnDiagnostic}
            </button>
          )}
          <button
            type="button"
            className={styles.btnGhost}
            onClick={() => scrollToSection("servicios")}
          >
            {t.hero.btnPackages}
          </button>
        </div>

        <p className={styles.auditPrompt}>
          {t.hero.auditPrompt}{" "}
          <Link
            className={styles.auditLink}
            href={packageHref(lang, "auditoria-seo-geo")}
            onClick={() =>
              trackEvent("package_click", {
                package: "auditoria-seo-geo",
                lang,
                location: "hero",
              })
            }
          >
            {t.hero.auditLink} <span aria-hidden="true">→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}

"use client";

import { Fragment, useRef, useState, useEffect } from "react";
import type { CSSProperties } from "react";
import { getTranslations } from "@/lib/i18n/translations";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import WhatsAppLink from "@/components/whatsapp-link/whatsapp-link";
import styles from "./main-hero.module.scss";

function scrollToSection(id: string): void {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

interface CounterProps {
  value: number;
  duration?: number;
  delay?: number;
}

function Counter({ value, duration = 1200, delay = 0 }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    let timerId: number;

    const runCounter = () => {
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        setCount(Math.floor(progress * value));
        if (progress < 1) {
          timerId = window.requestAnimationFrame(step);
        }
      };
      timerId = window.requestAnimationFrame(step);
    };

    const delayTimer = setTimeout(runCounter, delay);

    return () => {
      clearTimeout(delayTimer);
      if (timerId) window.cancelAnimationFrame(timerId);
    };
  }, [value, duration, delay]);

  return <>{count}</>;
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

        <div className={styles.divider} />

        <ul className={styles.manifestoList}>
          <li>
            <span>{t.hero.statYears}</span>
            <strong><Counter value={10} delay={900} />+</strong>
          </li>
        </ul>
      </div>
    </section>
  );
}

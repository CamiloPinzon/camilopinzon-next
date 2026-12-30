"use client";

import Link from "next/link";
import { getTranslations } from "@/lib/i18n/translations";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { getCommercialClose } from "@/lib/blog/commercial-close";
import { packageHref } from "@/lib/config/nav-links";
import { trackEvent } from "@/lib/analytics";
import WhatsAppLink from "@/components/whatsapp-link/whatsapp-link";
import styles from "./blog-cta.module.scss";

/** Cierre comercial al final de una entrada, según su categoría. */
export default function BlogCta({
  lang,
  tag,
}: {
  lang: string;
  tag?: string;
}) {
  const closeLang = lang === "es" ? "es" : "en";
  const t = getTranslations(closeLang);
  const close = getCommercialClose(tag);
  const copy = close.copy[closeLang];
  const pkg = close.packageSlug
    ? t.services.items.find((item) => item.slug === close.packageSlug)
    : undefined;

  const message = pkg ? pkg.whatsappMessage : t.hero.whatsappMessage;
  const whatsappUrl = getWhatsAppUrl(message);

  return (
    <aside className={styles.cta} aria-labelledby="blog-cta-title">
      <h2 id="blog-cta-title" className={styles.title}>
        {copy.title}
      </h2>
      <p className={styles.text}>{copy.text}</p>

      {pkg && (
        <p className={styles.price}>
          <span className={styles.priceFrom}>{t.services.fromLabel}</span>
          <span className={styles.priceValue}>{pkg.price}</span>
          {pkg.priceSuffix && (
            <span className={styles.priceSuffix}>{pkg.priceSuffix}</span>
          )}
        </p>
      )}

      <div className={styles.actions}>
        {pkg ? (
          <Link
            className={styles.primary}
            href={packageHref(lang, pkg.slug)}
            onClick={() =>
              trackEvent("package_click", {
                package: pkg.slug,
                lang,
                location: "blog_cta",
              })
            }
          >
            {t.blogPost.ctaDetails}
          </Link>
        ) : (
          <Link className={styles.primary} href={`/${lang}/#servicios`}>
            {t.hero.btnPackages}
          </Link>
        )}
        {whatsappUrl && (
          <WhatsAppLink
            className={styles.secondary}
            href={whatsappUrl}
            location="blog_cta"
            packageSlug={pkg?.slug}
            lang={lang}
          >
            {pkg ? pkg.cta : t.hero.btnDiagnostic}
          </WhatsAppLink>
        )}
      </div>
    </aside>
  );
}

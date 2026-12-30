"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getTranslations } from "@/lib/i18n/translations";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import WhatsAppLink from "@/components/whatsapp-link/whatsapp-link";
import { AGENCIES_PATH, REFERRALS_PATH } from "@/lib/config/nav-links";
import { getAgencyContent } from "@/lib/agencies/agency-content";
import { getReferralContent } from "@/lib/referrals/referral-content";
import styles from "./whatsapp-float.module.scss";

/**
 * Mensaje prellenado según la página: en la de un paquete habla de ese paquete,
 * en el blog de lo que leyó la persona, en la de agencias pide los precios de
 * marca blanca, en la de referidos ofrece recomendar un negocio y en el resto
 * pide el diagnóstico.
 */
function pickMessage(
  t: ReturnType<typeof getTranslations>,
  segments: string[],
  lang: string,
): { message: string; packageSlug?: string } {
  const [, section, slug] = segments;

  if (section === "servicios" && slug) {
    const pkg = t.services.items.find((item) => item.slug === slug);
    if (pkg) return { message: pkg.whatsappMessage, packageSlug: pkg.slug };
  }
  if (section === "blog") return { message: t.whatsappFloat.blogMessage };
  if (section === AGENCIES_PATH) {
    return { message: getAgencyContent(lang).whatsappMessage };
  }
  if (section === REFERRALS_PATH) {
    return { message: getReferralContent(lang).whatsappMessage };
  }
  return { message: t.hero.whatsappMessage };
}

export default function WhatsAppFloat() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const lang = segments[0] === "es" ? "es" : "en";
  const t = getTranslations(lang);

  const { message, packageSlug } = pickMessage(t, segments, lang);
  const url = getWhatsAppUrl(message);

  // En el inicio, el hero ya tiene su botón de WhatsApp. Mientras se ve, en móvil
  // este se oculta para no tapar el texto del hero.
  const isHome = segments.length <= 1;
  const [heroCtaVisible, setHeroCtaVisible] = useState(true);

  useEffect(() => {
    const cta = document.querySelector("[data-whatsapp-cta]");
    if (!cta) return;
    const observer = new IntersectionObserver(([entry]) =>
      setHeroCtaVisible(entry.isIntersecting),
    );
    observer.observe(cta);
    return () => observer.disconnect();
  }, [pathname]);

  if (!url) return null;

  return (
    <WhatsAppLink
      className={`${styles.float} ${isHome && heroCtaVisible ? styles.heroCtaVisible : ""}`}
      href={url}
      location="floating"
      packageSlug={packageSlug}
      lang={lang}
      aria-label={t.whatsappFloat.ariaLabel}
    >
      <svg
        className={styles.icon}
        viewBox="0 0 24 24"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="currentColor"
          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
        />
      </svg>
      <span className={styles.label}>{t.whatsappFloat.label}</span>
    </WhatsAppLink>
  );
}

import Link from "next/link";
import SocialLinks from "../social-links/social-links";
import FooterNewsletterForm from "./footer-newsletter-form";
import styles from "./footer.module.scss";
import { getTranslations } from "@/lib/i18n/translations";
import {
  NAV_LINKS,
  CONTACT_HASH,
  AGENCIES_PATH,
  REFERRALS_PATH,
  packageHref,
} from "@/lib/config/nav-links";
import { PRIVACY_PATH } from "@/lib/config/privacy";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ lang = "en" }: { lang?: string }) {
  const t = getTranslations(lang);

  const packageLinks = t.services.items.map((pkg) => ({
    label: pkg.title,
    href: packageHref(lang, pkg.slug),
  }));

  const footerLinks = [
    ...NAV_LINKS.flatMap((link) => [
      { label: t.nav[link.labelKey], href: `/${lang}/#${link.hash}` },
      ...(link.labelKey === "services" ? packageLinks : []),
    ]),
    { label: t.nav.contact, href: `/${lang}/#${CONTACT_HASH}` },
    { label: t.footer.agenciesLink, href: `/${lang}/${AGENCIES_PATH}` },
    { label: t.footer.referralsLink, href: `/${lang}/${REFERRALS_PATH}` },
  ];

  return (
    <footer className={styles.footer} role="contentinfo">
      <div>
        <p className={styles.brandName}>Camilo Pinzón</p>
        <span className={styles.brandRole}>{t.footer.role}</span>
        <div className={styles.socials}>
          <SocialLinks />
        </div>
      </div>
      <nav aria-label={t.footer.navLabel}>
        <ul className={styles.nav}>
          {footerLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        <span className={styles.newsletterLabel}>{t.footer.newsletterLabel}</span>
        <span className={styles.newsletterSub}>{t.footer.newsletterSub}</span>
        <FooterNewsletterForm
          placeholder={t.footer.newsletterPlaceholder}
          btnLabel={t.footer.newsletterBtn}
          label={t.footer.newsletterLabel}
          successMsg={t.footer.newsletterSuccess}
          errorMsg={t.footer.newsletterError}
          lang={lang || "en"}
        />
        <p className={styles.newsletterNote}>
          {t.footer.newsletterNote}{" "}
          <Link href={`/${lang}/${PRIVACY_PATH}`}>{t.footer.privacyLink}</Link>.
        </p>
      </div>
      <p className={styles.copyright}>
        {` © Copyright ${CURRENT_YEAR} Camilo Pinzón. All Rights Reserved. · `}
        <Link href={`/${lang}/${PRIVACY_PATH}`}>{t.footer.privacy}</Link>
        {" · Terms of Service"}
      </p>
    </footer>
  );
}

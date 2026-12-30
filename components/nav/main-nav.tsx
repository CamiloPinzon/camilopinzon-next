"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { getTranslations } from "@/lib/i18n/translations";
import { NAV_LINKS, CONTACT_HASH, packageHref } from "@/lib/config/nav-links";
import { trackEvent } from "@/lib/analytics";

import LanguageSwitcher from "./language-switcher";
import ThemeSelector from "../theme/theme-selector";
import HamburgerIcon from "../hamburger-icon/hamburger-icon";
import styles from "./main-nav.module.scss";

export default function MainNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Extract current language from pathname
  const currentLang = pathname.split("/")[1] || "en";
  const t = getTranslations(currentLang);

  const navLinks = NAV_LINKS.map((link) => ({
    label: t.nav[link.labelKey],
    href: `/${currentLang}/#${link.hash}`,
    hasPackages: link.labelKey === "services",
  }));

  const packageLinks = t.services.items.map((pkg) => ({
    slug: pkg.slug,
    label: pkg.title,
    href: packageHref(currentLang, pkg.slug),
  }));

  const onPackageClick = (slug: string) => {
    trackEvent("package_click", {
      package: slug,
      lang: currentLang,
      location: "menu",
    });
    setMenuOpen(false);
  };

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => link.hash)
      .concat(CONTACT_HASH)
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) setActiveSection(visible.target.id);
      },
      { threshold: 0.1, rootMargin: "-20% 0px -40% 0px" },
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname, currentLang]);

  /** Smooth scroll a un anchor — usa scrollIntoView + scroll-margin-top del CSS */
  const handleAnchorClick = (e: React.MouseEvent, sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMenuOpen(false);
  };

  return (
    <>
      <nav
        className={[
          styles.nav,
          "",
          scrolled ? styles.scrolled : "",
          menuOpen ? styles.open : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-label="Navegación principal"
      >
        <Link
          href={`/${currentLang}/`}
          className={styles.logo}
          onClick={(e) => {
            setMenuOpen(false);
            // If already on the home page, just scroll to top smoothly
            const isHome =
              pathname === `/${currentLang}` ||
              pathname === `/${currentLang}/` ||
              pathname === "/";
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
        >
          Camilo Pinzón
        </Link>

        <ul className={styles.links}>
          {navLinks.map((link) => {
            const hashIndex = link.href.indexOf("#");
            const isAnchor = hashIndex !== -1;
            const sectionId = isAnchor
              ? link.href.substring(hashIndex + 1)
              : null;

            const isActive = isAnchor
              ? pathname === `/${currentLang}` || pathname === "/"
                ? activeSection === sectionId
                : false
              : pathname.startsWith(link.href);

            return (
              <li
                key={link.label}
                className={link.hasPackages ? styles.hasSubmenu : undefined}
              >
                <Link
                  href={link.href}
                  className={isActive ? styles.linkActive : undefined}
                  onClick={
                    isAnchor && sectionId
                      ? (e) => handleAnchorClick(e, sectionId)
                      : undefined
                  }
                >
                  {link.label}
                </Link>
                {link.hasPackages && (
                  <ul className={styles.submenu} aria-label={link.label}>
                    {packageLinks.map((pkg) => (
                      <li key={pkg.slug}>
                        <Link
                          href={pkg.href}
                          className={
                            pathname === pkg.href ? styles.linkActive : undefined
                          }
                          onClick={() => onPackageClick(pkg.slug)}
                        >
                          {pkg.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
          <li>
            <LanguageSwitcher />
          </li>
          <li>
            <ThemeSelector />
          </li>
          <li>
            <Link
              href={`/${currentLang}/#${CONTACT_HASH}`}
              className={styles.cta}
              onClick={(e) => handleAnchorClick(e, "contacto")}
            >
              {t.nav.contact}
            </Link>
          </li>
        </ul>

        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen ? "true" : "false"}
          aria-controls="mobile-drawer"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          <HamburgerIcon open={menuOpen} />
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-drawer"
        className={[styles.drawer, menuOpen ? styles.drawerOpen : ""]
          .filter(Boolean)
          .join(" ")}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
      >
        {navLinks.map((link, i) => {
          const hashIndex = link.href.indexOf("#");
          const isAnchor = hashIndex !== -1;
          const sectionId = isAnchor
            ? link.href.substring(hashIndex + 1)
            : null;
          const isActive = isAnchor
            ? pathname === `/${currentLang}` || pathname === "/"
              ? activeSection === sectionId
              : false
            : pathname.startsWith(link.href);

          return (
            <Fragment key={link.label}>
              <Link
                href={link.href}
                className={[
                  styles.drawerLink,
                  isActive ? styles.drawerLinkActive : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={
                  isAnchor && sectionId
                    ? (e) => handleAnchorClick(e, sectionId)
                    : () => setMenuOpen(false)
                }
                style={{ animationDelay: `${i * 50}ms` }}
              >
                {link.label}
              </Link>
              {link.hasPackages && (
                <ul className={styles.drawerSub} aria-label={link.label}>
                  {packageLinks.map((pkg) => (
                    <li key={pkg.slug}>
                      <Link
                        href={pkg.href}
                        className={[
                          styles.drawerSubLink,
                          pathname === pkg.href ? styles.drawerLinkActive : "",
                        ]
                          .filter(Boolean)
                          .join(" ")}
                        onClick={() => onPackageClick(pkg.slug)}
                      >
                        {pkg.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </Fragment>
          );
        })}
        <div className={styles.drawerDivider} />
        <div style={{ marginBottom: '10px', display: 'flex', gap: '10px', flexDirection: 'column' }}>
          <LanguageSwitcher />
          <ThemeSelector />
        </div>
        <Link
          href={`/${currentLang}/#${CONTACT_HASH}`}
          className={styles.drawerCta}
          onClick={(e) => handleAnchorClick(e, "contacto")}
        >
          {t.nav.contact}
        </Link>
      </div>
    </>
  );
}

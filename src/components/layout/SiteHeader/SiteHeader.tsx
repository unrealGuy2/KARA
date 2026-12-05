"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { Container } from "@/components/layout/Container/Container";
import { Button } from "@/components/primitives/Button/Button";
import { KaraLogo } from "@/components/primitives/KaraLogo/KaraLogo";
import styles from "./SiteHeader.module.scss";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.inner}>
          <Link
            href="/"
            className={styles.brandLink}
            aria-label={`${siteConfig.companyName} home`}
            onClick={() => setMenuOpen(false)}
          >
            <KaraLogo />
          </Link>

          <nav className={styles.desktopNav} aria-label="Primary navigation">
            <ul className={styles.navList}>
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.navLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions}>
            <div className={styles.desktopCta}>
              <Button href={siteConfig.primaryCta.href} variant="primary" size="md">
                {siteConfig.primaryCta.label}
              </Button>
            </div>

            <button
              type="button"
              className={styles.menuToggle}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span className={styles.menuLabel}>{menuOpen ? "CLOSE" : "MENU"}</span>
              <span className={styles.menuIcon} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </Container>

      {menuOpen ? (
        <div id="mobile-navigation" className={styles.mobileDrawer}>
          <Container>
            <nav aria-label="Mobile navigation" className={styles.mobileNav}>
              <ul className={styles.mobileList}>
                {siteConfig.navigation.map((item, idx) => (
                  <li key={item.href} className={styles.mobileItem}>
                    <Link
                      href={item.href}
                      className={styles.mobileLink}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className={styles.mobileIndex}>
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className={styles.mobileCta}>
                <Button
                  href={siteConfig.primaryCta.href}
                  variant="primary"
                  size="lg"
                >
                  {siteConfig.primaryCta.label}
                </Button>
              </div>
            </nav>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

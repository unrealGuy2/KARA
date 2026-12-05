import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { Container } from "@/components/layout/Container/Container";
import { KaraLogo } from "@/components/primitives/KaraLogo/KaraLogo";
import styles from "./SiteFooter.module.scss";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.brandColumn}>
            <KaraLogo placement="footer" />
            <p className={styles.summary}>
              {siteConfig.metaDescription}
            </p>
          </div>

          <div className={styles.column}>
            <h3 className={styles.heading}>Sections</h3>
            <ul className={styles.linkList}>
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <h3 className={styles.heading}>Work</h3>
            <ul className={styles.linkList}>
              <li>
                <Link href="#partnerships" className={styles.link}>
                  Technical Partnerships
                </Link>
              </li>
              <li>
                <Link href="#solutions" className={styles.link}>
                  Direct Solutions
                </Link>
              </li>
              <li>
                <Link href="#demonstrations" className={styles.link}>
                  Demonstrations
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.column}>
            <h3 className={styles.heading}>Contact</h3>
            <Link href="#contact" className={styles.link}>
              Prepare a project brief
            </Link>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; {year} {siteConfig.companyName}. Geospatial Intelligence &amp; Technology.
          </p>
        </div>
      </Container>
    </footer>
  );
}

import Link from "next/link";
import type { ServiceDivision } from "@/data/homepageData";
import styles from "./ServiceMatrix.module.scss";

interface ServiceMatrixProps {
  divisions: ServiceDivision[];
}

export function ServiceMatrix({ divisions }: ServiceMatrixProps) {
  return (
    <div className={styles.matrix}>
      {divisions.map((division) => (
        <article
          key={division.id}
          id={division.id}
          className={`${styles.division} ${styles[division.id]}`}
        >
          <div className={styles.top}>
            <span className={styles.code}>{division.code}</span>
            <h3 className={styles.title}>{division.title}</h3>
            <p className={styles.purpose}>{division.purpose}</p>
          </div>

          <div className={styles.servicesBlock}>
            <h4 className={styles.subLabel}>Core Services</h4>
            <ul className={styles.serviceList}>
              {division.services.map((service) => (
                <li key={service} className={styles.serviceItem}>
                  <span className={styles.bullet} aria-hidden="true" />
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footer}>
            <div className={styles.deliverables}>
              <span className={styles.subLabel}>Typical Deliverables</span>
              <p className={styles.deliverableText}>{division.deliverables}</p>
            </div>
            <Link href="#contact" className={styles.actionLink}>
              <span>Enquire on {division.title}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

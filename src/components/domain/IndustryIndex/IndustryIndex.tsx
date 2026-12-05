import type { IndustrySector } from "@/data/homepageData";
import styles from "./IndustryIndex.module.scss";

interface IndustryIndexProps {
  sectors: IndustrySector[];
}

export function IndustryIndex({ sectors }: IndustryIndexProps) {
  return (
    <div className={styles.grid}>
      {sectors.map((sector) => (
        <article key={sector.index} className={styles.cell}>
          <div className={styles.cellHead}>
            <span className={styles.index}>{sector.index}</span>
            <h3 className={styles.name}>{sector.name}</h3>
          </div>
          <div className={styles.details}>
            <div className={styles.row}>
              <span className={styles.rowLabel}>Operational Challenge</span>
              <p className={styles.rowText}>{sector.challenge}</p>
            </div>
            <div className={styles.row}>
              <span className={styles.rowLabel}>Applicable Capability</span>
              <p className={styles.rowText}>{sector.capability}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

import type { DemonstrationItem } from "@/data/homepageData";
import { MonoLabel } from "@/components/primitives/MonoLabel/MonoLabel";
import { CartographicPlateVisual } from "@/components/domain/CartographicPlateVisual/CartographicPlateVisual";
import styles from "./DemonstrationGrid.module.scss";

interface DemonstrationGridProps {
  items: DemonstrationItem[];
}

export function DemonstrationGrid({ items }: DemonstrationGridProps) {
  return (
    <div className={styles.grid}>
      {items.map((item) => (
        <article key={item.id} className={styles.card}>
          <div className={styles.media}>
            <CartographicPlateVisual mode={item.plateMode} compact />
          </div>

          <div className={styles.body}>
            <div className={styles.metaRow}>
              <MonoLabel>{item.classification}</MonoLabel>
              <span className={styles.division}>{item.division}</span>
            </div>

            <h3 className={styles.title}>{item.title}</h3>

            <dl className={styles.specList}>
              <div className={styles.specRow}>
                <dt>Problem Addressed</dt>
                <dd>{item.problem}</dd>
              </div>
              <div className={styles.specRow}>
                <dt>Public Datasets Referenced</dt>
                <dd>
                  <ul className={styles.datasetList}>
                    {item.datasets.map((ds) => (
                      <li key={ds}>{ds}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className={styles.specRow}>
                <dt>What Was Analyzed</dt>
                <dd>{item.whatWasAnalyzed}</dd>
              </div>
              <div className={styles.specRow}>
                <dt>Study Area</dt>
                <dd>{item.studyArea}</dd>
              </div>
              <div className={styles.specRow}>
                <dt>Observation Period</dt>
                <dd>{item.observationPeriod}</dd>
              </div>
              <div className={styles.specRow}>
                <dt>Representative Method</dt>
                <dd>{item.method}</dd>
              </div>
              <div className={styles.specRow}>
                <dt>Outputs</dt>
                <dd>{item.outputs}</dd>
              </div>
              <div className={styles.specRow}>
                <dt>Findings</dt>
                <dd>{item.findings}</dd>
              </div>
              <div className={styles.specRow}>
                <dt>Limitations</dt>
                <dd>{item.limitations}</dd>
              </div>
            </dl>
          </div>
        </article>
      ))}
    </div>
  );
}

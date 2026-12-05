import styles from "./SectionHeader.module.scss";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  lead?: string;
  headingId?: string;
  layout?: "stacked" | "split";
}

export function SectionHeader({
  index,
  label,
  title,
  lead,
  headingId,
  layout = "split",
}: SectionHeaderProps) {
  return (
    <header className={`${styles.header} ${styles[layout]}`}>
      <div className={styles.primary}>
        <div className={styles.eyebrow}>
          <span className={styles.marker} aria-hidden="true" />
          <span className={styles.index}>{index}</span>
          <span className={styles.divider} aria-hidden="true">
            /
          </span>
          <span className={styles.label}>{label}</span>
        </div>
        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
      </div>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
    </header>
  );
}

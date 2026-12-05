import type { ReactNode } from "react";
import styles from "./FigurePlate.module.scss";

interface FigurePlateProps {
  figureNumber: string;
  title: string;
  metadata: string;
  caption: string;
  sourceNote?: string;
  surface?: "light" | "dark";
  children: ReactNode;
}

export function FigurePlate({
  figureNumber,
  title,
  metadata,
  caption,
  sourceNote,
  surface = "light",
  children,
}: FigurePlateProps) {
  return (
    <figure className={`${styles.plate} ${styles[surface]}`}>
      <div className={styles.headerBar}>
        <span className={styles.figId}>{figureNumber}</span>
        <span className={styles.figTitle}>{title}</span>
        <span className={styles.figMeta}>{metadata}</span>
      </div>
      <div className={styles.viewport}>{children}</div>
      <figcaption className={styles.captionBar}>
        <span className={styles.caption}>{caption}</span>
        {sourceNote ? <span className={styles.source}>{sourceNote}</span> : null}
      </figcaption>
    </figure>
  );
}

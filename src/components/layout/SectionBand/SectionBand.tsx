import type { ReactNode } from "react";
import styles from "./SectionBand.module.scss";

type SurfaceVariant = "canvas" | "subtle" | "dark";
type SpacingVariant = "default" | "compact" | "hero";

interface SectionBandProps {
  id?: string;
  surface?: SurfaceVariant;
  spacing?: SpacingVariant;
  borderTop?: boolean;
  borderBottom?: boolean;
  ariaLabelledBy?: string;
  children: ReactNode;
  className?: string;
}

export function SectionBand({
  id,
  surface = "canvas",
  spacing = "default",
  borderTop = false,
  borderBottom = false,
  ariaLabelledBy,
  children,
  className,
}: SectionBandProps) {
  const classes = [
    styles.band,
    styles[surface],
    styles[spacing],
    borderTop ? styles.borderTop : "",
    borderBottom ? styles.borderBottom : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={classes}
    >
      {children}
    </section>
  );
}

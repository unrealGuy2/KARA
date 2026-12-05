import type { ReactNode } from "react";
import styles from "./MonoLabel.module.scss";

type MonoLabelVariant = "default" | "classification" | "signal";

interface MonoLabelProps {
  children: ReactNode;
  variant?: MonoLabelVariant;
  className?: string;
}

export function MonoLabel({
  children,
  variant = "default",
  className,
}: MonoLabelProps) {
  return (
    <span className={`${styles.label} ${styles[variant]} ${className ?? ""}`}>
      {children}
    </span>
  );
}

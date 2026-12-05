import { siteConfig } from "@/config/siteConfig";
import styles from "./KaraLogo.module.scss";

interface KaraLogoProps {
  placement?: "header" | "footer";
}

export function KaraLogo({ placement = "header" }: KaraLogoProps) {
  const { src, alt, naturalWidth, naturalHeight } = siteConfig.logo;

  if (src) {
    return (
      <span className={`${styles.logoFrame} ${styles[placement]}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={alt}
          width={naturalWidth}
          height={naturalHeight}
          className={styles.logoImage}
        />
      </span>
    );
  }

  return (
    <span
      className={styles.emptySlot}
      role="img"
      aria-label={`${alt} — Reserved logo asset slot`}
    >
      <span className={styles.slotLabel}>LOGO ASSET SLOT</span>
    </span>
  );
}

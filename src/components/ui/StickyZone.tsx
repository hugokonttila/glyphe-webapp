import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import styles from "./StickyZone.module.css";

/**
 * Mobile-only download bar, pure CSS: it sticks to the bottom of the viewport
 * while this zone is on screen, and scrolls away when the zone ends
 * (place the zone right before the downloads section).
 */
export function StickyZone({ children }: { children: ReactNode }) {
  const t = useTranslations("StickyCta");
  return (
    <div>
      {children}
      <div className={styles.bar}>
        <Link href="/ressources" className={styles.cta}>
          {t("label")}
        </Link>
      </div>
    </div>
  );
}

import { useTranslations } from "next-intl";
import { magnitudes } from "@/data/jeu";
import styles from "./MagnitudeChips.module.css";

export function MagnitudeChips() {
  const t = useTranslations("Magnitudes");
  return (
    <ol className={styles.chips} aria-label={t("label")}>
      {magnitudes.map((m) => (
        <li key={m} className={m === "mythique" ? styles.mythique : undefined}>
          {t(m)}
        </li>
      ))}
    </ol>
  );
}

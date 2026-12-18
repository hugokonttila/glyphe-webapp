import { useTranslations } from "next-intl";
import styles from "./Promesses.module.css";

const ids = ["explorer", "magie", "epoques"] as const;

export function Promesses() {
  const t = useTranslations("Home.promesses");

  return (
    <section className={`wrap ${styles.promesses}`} aria-label={t("label")}>
      <ol className={styles.list}>
        {ids.map((id) => (
          <li key={id} className={styles.item} data-reveal>
            <p className="label muted">{t(`${id}.num`)}</p>
            <h2 className={`titre ${styles.titre}`}>{t(`${id}.titre`)}</h2>
            <p className={styles.texte}>{t(`${id}.texte`)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

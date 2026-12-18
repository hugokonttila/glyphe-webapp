import { useTranslations } from "next-intl";
import { epoques } from "@/data/jeu";
import styles from "./EraTimeline.module.css";

export function EraTimeline({ label }: { label: string }) {
  const t = useTranslations("Epoques");
  const tc = useTranslations("Common");

  return (
    <div className={styles.timeline}>
      <p className="label muted">{label}</p>
      <ol className={styles.eras}>
        {epoques.map((e) => {
          const jouable = "jouable" in e && e.jouable;
          return (
            <li key={e.id} className={jouable ? styles.jouable : undefined}>
              <p className={`titre ${styles.annee}`}>{t(`${e.id}.annee`)}</p>
              <p className={styles.texte}>
                {e.id === "nouvelEmpire" && (
                  <strong>{t("nouvelEmpire.titre")}. </strong>
                )}
                {t(`${e.id}.texte`)}
                {jouable && (
                  <span className={styles.badge}> {tc("playable")}</span>
                )}
              </p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

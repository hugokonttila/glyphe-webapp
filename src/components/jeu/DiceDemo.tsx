import { useTranslations } from "next-intl";
import { exempleJet } from "@/data/jeu";
import styles from "./DiceDemo.module.css";
import { DifficultyLadder } from "./DifficultyLadder";

/** The Module Cœur's own example roll (p.5): Commun 4+, rang 2, 3D6 → 5, 4, 2. */
export function DiceDemo() {
  const t = useTranslations("Dice");
  const { seuil, des } = exempleJet;

  return (
    <div className={styles.demo}>
      <p className="label muted">{t("label")}</p>
      <p className={styles.setup}>
        {t.rich("setup", { strong: (c) => <strong>{c}</strong> })}
      </p>
      <div className={styles.row}>
        <ol className={styles.dice} aria-label={t("rollLabel")}>
          {des.map((value) => {
            const hit = value >= seuil;
            return (
              <li
                key={value}
                className={`titre ${styles.die} ${hit ? styles.hit : styles.miss}`}
              >
                <span aria-hidden="true">{value}</span>
                <span className="visually-hidden">
                  {t("die", { value, result: hit ? "hit" : "miss" })}
                </span>
              </li>
            );
          })}
        </ol>
        <div className={styles.verdict}>
          <p className={`titre ${styles.verdictTitle}`}>{t("verdict")}</p>
          <p className="muted">{t("detail")}</p>
        </div>
      </div>
      <DifficultyLadder active="commun" />
    </div>
  );
}

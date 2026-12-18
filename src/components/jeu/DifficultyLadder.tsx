import { useTranslations } from "next-intl";
import { difficultes } from "@/data/jeu";
import styles from "./DifficultyLadder.module.css";

type Id = (typeof difficultes)[number]["id"];

export function DifficultyLadder({ active }: { active?: Id }) {
  const t = useTranslations("Difficultes");
  const td = useTranslations("Dice");

  return (
    <div className={styles.ladder}>
      <p className="label muted">{td("ladderLabel")}</p>
      <ol className={styles.steps}>
        {difficultes.map((d) => (
          <li
            key={d.id}
            className={d.id === active ? styles.active : undefined}
            aria-current={d.id === active ? "true" : undefined}
          >
            <span
              className={styles.bar}
              style={{ height: `${6 + d.score * 2.5}px` }}
            />
            <span className={styles.name}>
              {t(d.id)} · {d.score}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

import { useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { ArtImage } from "@/components/ui/ArtImage";
import { creatures } from "@/data/jeu";
import styles from "./CreatureLineup.module.css";

/** Creatures standing in the fog, at their relative sizes. */
export function CreatureLineup() {
  const t = useTranslations("Creatures");

  return (
    <div className={styles.scene}>
      <ul className={styles.lineup}>
        {creatures.map((c) => (
          <li
            key={c.id}
            className={styles.creature}
            style={{ "--h": c.hauteur } as CSSProperties}
          >
            <ArtImage
              src={c.image}
              alt={t(`${c.id}.alt`)}
              sizes="(max-width: 767px) 45vw, 260px"
              className={styles.image}
            />
            <div className={styles.caption}>
              <p className={styles.nom}>{t(`${c.id}.nom`)}</p>
              <p className={`muted ${styles.menace}`}>{t(`${c.id}.menace`)}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className={styles.fog} aria-hidden="true" />
    </div>
  );
}

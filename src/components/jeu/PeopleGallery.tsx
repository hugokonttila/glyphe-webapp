import Image from "next/image";
import { useTranslations } from "next-intl";
import { type PeupleId, peuples } from "@/data/jeu";
import styles from "./PeopleGallery.module.css";

type Props = { ids?: readonly PeupleId[] };

/** Ink cut-outs on the fog (treatment A). Scroll-snap carousel on small screens. */
export function PeopleGallery({ ids }: Props) {
  const t = useTranslations("Peuples");
  const list = ids ? peuples.filter((p) => ids.includes(p.id)) : peuples;

  return (
    <ul className={styles.gallery} data-count={list.length}>
      {list.map((p) => (
        <li key={p.id} className={styles.card}>
          <div className={styles.figure}>
            <Image
              src={p.image}
              alt={t(`${p.id}.alt`)}
              sizes="(max-width: 767px) 70vw, (max-width: 1200px) 30vw, 300px"
              className={styles.image}
            />
          </div>
          <h3 className={`titre ${styles.nom}`}>{t(`${p.id}.nom`)}</h3>
          <p className={`muted ${styles.trait}`}>{t(`${p.id}.trait`)}</p>
        </li>
      ))}
    </ul>
  );
}

import { useTranslations } from "next-intl";
import { ArtImage } from "@/components/ui/ArtImage";
import { DownloadIcon } from "@/components/ui/icons";
import { ouvrages } from "@/data/jeu";
import { downloadUrl } from "@/lib/downloads";
import styles from "./BookShelf.module.css";

/** The four free downloads, with real cover renders. */
export function BookShelf() {
  const t = useTranslations("Ouvrages");
  const tc = useTranslations("Common");

  return (
    <ul className={styles.shelf}>
      {ouvrages.map((o) => {
        const title = t(`${o.id}.titre`);
        return (
          <li key={o.id} className={styles.book} data-reveal>
            <div
              className={`${styles.cover} ${"paysage" in o ? styles.paysage : ""}`}
            >
              <ArtImage
                src={o.image}
                alt={t(`${o.id}.alt`)}
                sizes="(max-width: 767px) 80vw, (max-width: 1200px) 45vw, 300px"
                className={styles.image}
              />
            </div>
            <h3 className={`titre ${styles.title}`}>{title}</h3>
            <p className={`muted ${styles.description}`}>
              {t(`${o.id}.description`)}
            </p>
            <div className={styles.meta}>
              <a
                href={downloadUrl(o.fichier)}
                download
                className={styles.download}
                aria-label={t("downloadLabel", { title, size: o.tailleMo })}
              >
                {tc("download")}
                <DownloadIcon />
              </a>
              <span className="muted">{t("format", { size: o.tailleMo })}</span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

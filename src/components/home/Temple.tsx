import { useTranslations } from "next-intl";
import deuxRives from "@/assets/art/deux_rives.png";
import { ArtImage } from "@/components/ui/ArtImage";
import { Button } from "@/components/ui/Button";
import { ouvrage } from "@/data/jeu";
import { downloadUrl } from "@/lib/downloads";
import styles from "./Temple.module.css";

/** The colour reveal: the one painting on the page (treatment B). No spoilers. */
export function Temple() {
  const t = useTranslations("Home.temple");

  return (
    <section
      className={`encre ${styles.temple}`}
      aria-labelledby="temple-titre"
    >
      <figure className={styles.peinture}>
        <ArtImage
          src={deuxRives}
          alt={t("imageAlt")}
          sizes="(max-width: 900px) 100vw, 55vw"
          className={styles.image}
        />
        <figcaption className={`label ${styles.caption}`}>
          {t("caption")}
        </figcaption>
      </figure>
      <div className={styles.texte}>
        <p className={`label ${styles.accent}`}>{t("label")}</p>
        <h2 className={`titre ${styles.titre}`} id="temple-titre" data-reveal>
          {t.rich("title", {
            accent: (c) => <span className={styles.ecarlate}>{c}</span>,
          })}
        </h2>
        <p className="muted">{t("teaser")}</p>
        <dl className={styles.tags}>
          <div>
            <dt className="titre">{t("tag1")}</dt>
            <dd className="muted">{t("tag1Detail")}</dd>
          </div>
          <div>
            <dt className="titre">{t("tag2")}</dt>
            <dd className="muted">{t("tag2Detail")}</dd>
          </div>
        </dl>
        <div className={styles.actions}>
          <Button
            href={downloadUrl(ouvrage("temple").fichier)}
            file
            variant="cire"
            icon="download"
          >
            {t("cta")}
          </Button>
          <Button href="/aventures/temple-ecarlate" variant="lien">
            {t("link")}
          </Button>
        </div>
      </div>
    </section>
  );
}

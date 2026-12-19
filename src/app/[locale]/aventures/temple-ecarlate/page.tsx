import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import deuxRives from "@/assets/art/deux_rives.png";
import plan from "@/assets/art/guinguette_plan.png";
import archiviste from "@/assets/art/parlementer.png";
import temple from "@/components/home/Temple.module.css";
import styles from "@/components/pages/Inner.module.css";
import { ArtImage } from "@/components/ui/ArtImage";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { ouvrage } from "@/data/jeu";
import { downloadUrl } from "@/lib/downloads";
import { initLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await initLocale(params);
  return pageMetadata(locale, "temple", "/aventures/temple-ecarlate");
}

const contenu = ["actes", "cartes", "pnj", "conseils"] as const;

export default async function TemplePage({ params }: LocaleParams) {
  await initLocale(params);
  return <TempleEcarlate />;
}

function TempleEcarlate() {
  const t = useTranslations("Temple");
  const th = useTranslations("Home.temple");
  const file = downloadUrl(ouvrage("temple").fichier);

  return (
    <>
      <section
        className={`encre ${temple.temple}`}
        aria-labelledby="temple-titre"
      >
        <figure className={temple.peinture}>
          <ArtImage
            src={deuxRives}
            alt={th("imageAlt")}
            sizes="(max-width: 900px) 100vw, 55vw"
            className={temple.image}
            preload
          />
          <figcaption className={`label ${temple.caption}`}>
            {th("caption")}
          </figcaption>
        </figure>
        <div className={temple.texte}>
          <p className={`label ${temple.accent}`}>{t("label")}</p>
          <h1 className={`titre ${temple.titre}`} id="temple-titre">
            {th.rich("title", {
              accent: (c) => <span className={temple.ecarlate}>{c}</span>,
            })}
          </h1>
          <p className="lead">{th("teaser")}</p>
          <p className="muted">{t("intro")}</p>
          <div className={temple.actions}>
            <Button href={file} file variant="cire" icon="download">
              {t("cta")}
            </Button>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="livret">
        <div className={`wrap ${styles.split}`}>
          <div className={styles.prose}>
            <SectionHead
              label={t("contenu.label")}
              title={t("contenu.title")}
              id="livret"
            />
            <ul className={styles.list}>
              {contenu.map((id) => (
                <li key={id}>{t(`contenu.${id}`)}</li>
              ))}
            </ul>
          </div>
          <ArtImage
            src={plan}
            alt={t("lieu.planAlt")}
            sizes="(max-width: 900px) 100vw, 520px"
            className={styles.painting}
            data-reveal
          />
        </div>
      </section>

      <section className="clair section" aria-labelledby="lieu">
        <div className={`wrap ${styles.split}`}>
          <ArtImage
            src={archiviste}
            alt={t("lieu.sceneAlt")}
            sizes="(max-width: 900px) 100vw, 480px"
            className={styles.painting}
            data-reveal
          />
          <div className={styles.prose}>
            <SectionHead
              label={t("lieu.label")}
              title={t("lieu.title")}
              id="lieu"
            />
            <p>{t("lieu.text")}</p>
            <p className="recit">{t("noSpoil")}</p>
            <div className={styles.actions}>
              <Button href={file} file variant="cire" icon="download">
                {t("cta")}
              </Button>
              <Button href="/ressources" variant="lien">
                {t("secondary")}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

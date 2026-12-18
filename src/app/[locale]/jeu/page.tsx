import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { DiceDemo } from "@/components/jeu/DiceDemo";
import { MagnitudeChips } from "@/components/jeu/MagnitudeChips";
import { PeopleGallery } from "@/components/jeu/PeopleGallery";
import styles from "@/components/pages/Inner.module.css";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHead } from "@/components/ui/SectionHead";
import { Sigil } from "@/components/ui/Sigil";
import { ouvrage } from "@/data/jeu";
import { downloadUrl } from "@/lib/downloads";
import { initLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await initLocale(params);
  return pageMetadata(locale, "jeu", "/jeu");
}

const regles = ["carac", "aptitude", "difficulte", "rang", "points"] as const;
const creation = [
  "peuple",
  "caracs",
  "aptitudes",
  "points",
  "glyphes",
] as const;

export default async function JeuPage({ params }: LocaleParams) {
  await initLocale(params);
  return <Jeu />;
}

function Jeu() {
  const t = useTranslations("Jeu");

  return (
    <>
      <PageHero
        label={t("label")}
        title={t("title")}
        lead={t("lead")}
        sigil="transfert"
      />

      <section className="clair section" aria-labelledby="regles">
        <div className="wrap">
          <SectionHead
            label={t("regles.label")}
            title={t("regles.title")}
            id="regles"
          />
          <ol className={styles.steps}>
            {regles.map((id) => (
              <li key={id} className={styles.step} data-reveal>
                <h3 className={`titre ${styles.stepTitle}`}>
                  {t(`regles.steps.${id}.titre`)}
                </h3>
                <p className={styles.stepText}>
                  {t(`regles.steps.${id}.texte`)}
                </p>
              </li>
            ))}
          </ol>
          <div className={styles.demo}>
            <DiceDemo />
          </div>
        </div>
      </section>

      <section className="encre section" aria-labelledby="glyphes">
        <div className={`wrap ${styles.split}`}>
          <div className={styles.prose}>
            <SectionHead
              label={t("glyphes.label")}
              title={t("glyphes.title")}
              id="glyphes"
              accent
            />
            <p className="muted">{t("glyphes.p1")}</p>
            <p className="muted">{t("glyphes.p2")}</p>
            <MagnitudeChips />
          </div>
          <Sigil
            name="feu"
            mode="eveil"
            alt={t("glyphes.glypheFeu")}
            sizes="(max-width: 900px) 70vw, 440px"
          />
        </div>
      </section>

      <section id="peuples" className="section" aria-labelledby="peuples-titre">
        <div className="wrap">
          <div className={styles.headRow}>
            <SectionHead
              label={t("peuples.label")}
              title={t("peuples.title")}
              id="peuples-titre"
            />
            <p className={`muted ${styles.headText}`}>{t("peuples.text")}</p>
          </div>
          <PeopleGallery />
        </div>
      </section>

      <section className="clair section" aria-labelledby="creation">
        <div className="wrap">
          <SectionHead
            label={t("creation.label")}
            title={t("creation.title")}
            id="creation"
          />
          <ol className={styles.steps}>
            {creation.map((id) => (
              <li key={id} className={styles.step} data-reveal>
                <p className={styles.stepText}>{t(`creation.steps.${id}`)}</p>
              </li>
            ))}
          </ol>
          <div className={`${styles.actions} ${styles.spaced}`}>
            <Button
              href={downloadUrl(ouvrage("fiche").fichier)}
              file
              variant="cire"
              icon="download"
            >
              {t("creation.cta")}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

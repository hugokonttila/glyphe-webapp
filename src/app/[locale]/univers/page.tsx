import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import carte from "@/assets/art/carte_brumes.png";
import traversee from "@/assets/art/traversee.png";
import vaisseau from "@/assets/art/vaisseau.png";
import { EraTimeline } from "@/components/jeu/EraTimeline";
import styles from "@/components/pages/Inner.module.css";
import { ArtImage } from "@/components/ui/ArtImage";
import { PageHero } from "@/components/ui/PageHero";
import { Quote } from "@/components/ui/Quote";
import { SectionHead } from "@/components/ui/SectionHead";
import { Sigil } from "@/components/ui/Sigil";
import { initLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await initLocale(params);
  return pageMetadata(locale, "univers", "/univers");
}

const factions = ["hydre", "messagers", "tisserands", "academie"] as const;

export default async function UniversPage({ params }: LocaleParams) {
  await initLocale(params);
  return <Univers />;
}

function Univers() {
  const t = useTranslations("Univers");
  const th = useTranslations("Home.univers");

  return (
    <>
      <PageHero
        label={t("label")}
        title={t("title")}
        lead={t("lead")}
        sigil="vue"
      />

      <section className="section" aria-labelledby="brume">
        <div className={`wrap ${styles.split}`}>
          <div className={styles.prose}>
            <SectionHead
              label={t("brume.label")}
              title={t("brume.title")}
              id="brume"
            />
            <p>{t("brume.p1")}</p>
            <p>{t("brume.p2")}</p>
          </div>
          <div className={styles.aside} data-reveal>
            <Quote text={t("brume.quote")} by={t("brume.quoteBy")} />
          </div>
        </div>
      </section>

      <section className="encre section" aria-labelledby="dieux">
        <div className={`wrap ${styles.split}`}>
          <div className={styles.prose}>
            <SectionHead
              label={t("dieux.label")}
              title={t("dieux.title")}
              id="dieux"
              accent
            />
            <p className="muted">{t("dieux.p1")}</p>
            <p className="muted">{t("dieux.p2")}</p>
          </div>
          <ArtImage
            src={traversee}
            alt={t("dieux.imageAlt")}
            sizes="(max-width: 900px) 100vw, 560px"
            className={styles.painting}
            data-reveal
          />
        </div>
      </section>

      <section className={`section ${styles.relative}`} aria-labelledby="flux">
        <Sigil name="a" className={styles.watermark} sizes="520px" />
        <div className={`wrap ${styles.narrow}`}>
          <SectionHead
            label={t("flux.label")}
            title={t("flux.title")}
            id="flux"
          />
          <p>{t("flux.p1")}</p>
          <p>{t("flux.p2")}</p>
        </div>
      </section>

      <section className="encre section" aria-labelledby="epoques">
        <div className={`wrap ${styles.split}`}>
          <div className={styles.prose}>
            <SectionHead
              label={t("epoques.label")}
              title={t("epoques.title")}
              id="epoques"
              accent
            />
            <p className="muted">{t("epoques.text")}</p>
          </div>
          <ArtImage
            src={vaisseau}
            alt={t("epoques.imageAlt")}
            sizes="(max-width: 900px) 100vw, 560px"
            className={styles.painting}
            data-reveal
          />
        </div>
        <div className={`wrap ${styles.spaced}`}>
          <EraTimeline label={th("erasLabel")} />
        </div>
      </section>

      <section className="section" aria-labelledby="factions">
        <div className="wrap">
          <SectionHead
            label={t("factions.label")}
            title={t("factions.title")}
            id="factions"
          />
          <ul className={styles.cards}>
            {factions.map((f) => (
              <li key={f} className={styles.card} data-reveal>
                <h3 className={`titre ${styles.cardTitle}`}>
                  {t(`factions.${f}.nom`)}
                </h3>
                <p className="label muted">{t(`factions.${f}.sous`)}</p>
                <p className={styles.cardText}>{t(`factions.${f}.texte`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="atlas"
        className="encre section"
        aria-labelledby="atlas-titre"
      >
        <div className="wrap">
          <div className={styles.headRow}>
            <SectionHead
              label={t("atlas.label")}
              title={t("atlas.title")}
              id="atlas-titre"
              accent
            />
            <p className={`muted ${styles.headText}`}>{t("atlas.text")}</p>
          </div>
          <a
            href={carte.src}
            className={styles.mapLink}
            target="_blank"
            rel="noopener"
          >
            <ArtImage
              src={carte}
              alt={th("mapAlt")}
              sizes="(max-width: 1340px) 100vw, 1280px"
              className={styles.map}
            />
            <span className="label">{t("atlas.open")} ↗</span>
          </a>
        </div>
      </section>
    </>
  );
}

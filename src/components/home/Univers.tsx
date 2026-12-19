import { useTranslations } from "next-intl";
import carte from "@/assets/art/carte_brumes.png";
import { EraTimeline } from "@/components/jeu/EraTimeline";
import { ArtImage } from "@/components/ui/ArtImage";
import { Button } from "@/components/ui/Button";
import { Quote } from "@/components/ui/Quote";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Univers.module.css";

export function Univers() {
  const t = useTranslations("Home.univers");

  return (
    <section className="encre section" aria-labelledby="univers-titre">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.texte}>
          <SectionHead
            label={t("label")}
            title={t("title")}
            id="univers-titre"
            accent
          />
          <Quote text={t("quote")} by={t("quoteBy")} />
          <div>
            <Button href="/univers" variant="lien">
              {t("link")}
            </Button>
          </div>
        </div>
        <div className={styles.carte} data-reveal>
          <ArtImage
            src={carte}
            alt={t("mapAlt")}
            sizes="(max-width: 900px) 100vw, 720px"
            className={styles.image}
          />
        </div>
      </div>
      <div className={`wrap ${styles.epoques}`}>
        <EraTimeline label={t("erasLabel")} />
      </div>
    </section>
  );
}

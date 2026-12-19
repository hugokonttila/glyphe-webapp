import { useTranslations } from "next-intl";
import cervide from "@/assets/art/cervide.png";
import hybride from "@/assets/art/hybride.png";
import brume from "@/assets/art/texture_brume.png";
import { ArtImage } from "@/components/ui/ArtImage";
import { Button } from "@/components/ui/Button";
import { Sigil } from "@/components/ui/Sigil";
import styles from "./Hero.module.css";

export function Hero() {
  const t = useTranslations("Home.hero");
  const tc = useTranslations("Common");

  return (
    <section className={styles.hero} aria-labelledby="hero-titre">
      <div className={styles.fond} aria-hidden="true">
        <ArtImage
          src={brume}
          alt=""
          sizes="120vw"
          className={`${styles.brume} ${styles.brume1}`}
          preload
        />
        <ArtImage
          src={brume}
          alt=""
          sizes="120vw"
          className={`${styles.brume} ${styles.brume2}`}
        />
        <Sigil name="vue" className={styles.sceau} sizes="720px" />
      </div>

      <div className={styles.personnages}>
        <ArtImage
          src={hybride}
          alt={t("altHybride")}
          sizes="(max-width: 767px) 1px, 460px"
          className={styles.hybride}
          loading="eager"
        />
        <ArtImage
          src={cervide}
          alt={t("altCervide")}
          sizes="(max-width: 767px) 80vw, 420px"
          className={styles.cervide}
          preload
        />
      </div>
      <div className={styles.voile} aria-hidden="true" />

      <div className={`wrap ${styles.contenu}`}>
        <p className="label muted">{t("label")}</p>
        <h1 className={`titre ${styles.titre}`} id="hero-titre">
          {t("title")}
        </h1>
        <p className={`lead ${styles.lead}`}>{t("lead")}</p>
        <div className={styles.actions}>
          <Button href="/ressources" variant="cire" icon="download">
            {t("cta")}
          </Button>
          <Button href="/univers" variant="lien">
            {t("link")}
          </Button>
        </div>
        <p className={`muted ${styles.note}`}>{tc("freeNote")}</p>
      </div>
    </section>
  );
}

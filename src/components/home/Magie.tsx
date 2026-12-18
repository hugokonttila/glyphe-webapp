import { useTranslations } from "next-intl";
import { MagnitudeChips } from "@/components/jeu/MagnitudeChips";
import { SectionHead } from "@/components/ui/SectionHead";
import { Sigil } from "@/components/ui/Sigil";
import styles from "./Magie.module.css";

export function Magie() {
  const t = useTranslations("Home.magie");

  return (
    <section
      className={`encre section ${styles.magie}`}
      aria-labelledby="magie-titre"
    >
      <div className={`wrap ${styles.grid}`}>
        <Sigil
          name="feu"
          mode="eveil"
          className={styles.sigil}
          sizes="(max-width: 900px) 70vw, 520px"
        />
        <div className={styles.texte}>
          <SectionHead
            label={t("label")}
            title={t("title")}
            id="magie-titre"
            accent
          />
          <p className="muted">{t("text")}</p>
          <MagnitudeChips />
        </div>
      </div>
    </section>
  );
}

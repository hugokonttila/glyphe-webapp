import { useTranslations } from "next-intl";
import { CreatureLineup } from "@/components/jeu/CreatureLineup";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { ouvrage } from "@/data/jeu";
import { downloadUrl } from "@/lib/downloads";
import styles from "./Bestiaire.module.css";

export function Bestiaire() {
  const t = useTranslations("Home.bestiaire");

  return (
    <section className="section" aria-labelledby="bestiaire-titre">
      <div className="wrap">
        <div className={styles.head}>
          <SectionHead
            label={t("label")}
            title={t("title")}
            id="bestiaire-titre"
          />
          <Button
            href={downloadUrl(ouvrage("bestiaire").fichier)}
            file
            variant="encre"
            icon="arrow"
          >
            {t("cta")}
          </Button>
        </div>
        <CreatureLineup />
      </div>
    </section>
  );
}

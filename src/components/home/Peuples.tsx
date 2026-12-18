import { useTranslations } from "next-intl";
import { PeopleGallery } from "@/components/jeu/PeopleGallery";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Peuples.module.css";

export function Peuples() {
  const t = useTranslations("Home.peuples");

  return (
    <section className="section" aria-labelledby="peuples-titre">
      <div className="wrap">
        <div className={styles.head}>
          <SectionHead
            label={t("label")}
            title={t("title")}
            id="peuples-titre"
          />
          <p className={`muted ${styles.intro}`}>{t("intro")}</p>
        </div>
        <PeopleGallery ids={["arboreides", "fees", "ombres", "ursides"]} />
        <div className={styles.more}>
          <Button href="/jeu#peuples" variant="lien" icon="arrow">
            {t("link")}
          </Button>
        </div>
      </div>
    </section>
  );
}

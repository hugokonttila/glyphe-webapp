import { useTranslations } from "next-intl";
import { BookShelf } from "@/components/jeu/BookShelf";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Ressources.module.css";

export function Ressources() {
  const t = useTranslations("Home.ressources");

  return (
    <section
      id="ressources"
      className="section"
      aria-labelledby="ressources-titre"
    >
      <div className="wrap">
        <div className={styles.head}>
          <SectionHead
            label={t("label")}
            title={t("title")}
            id="ressources-titre"
          />
          <p className={`muted ${styles.text}`}>{t("text")}</p>
        </div>
        <BookShelf />
      </div>
    </section>
  );
}

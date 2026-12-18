import { useTranslations } from "next-intl";
import { DiceDemo } from "@/components/jeu/DiceDemo";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./CommentOnJoue.module.css";

export function CommentOnJoue() {
  const t = useTranslations("Home.jeu");

  return (
    <section className="clair section" aria-labelledby="jeu-titre">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.texte}>
          <SectionHead label={t("label")} title={t("title")} id="jeu-titre" />
          <p>{t("text")}</p>
          <div>
            <Button href="/jeu" variant="lien">
              {t("link")}
            </Button>
          </div>
        </div>
        <div data-reveal>
          <DiceDemo />
        </div>
      </div>
    </section>
  );
}

import { useTranslations } from "next-intl";
import styles from "@/components/pages/Inner.module.css";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <section className="section">
      <div className={`wrap ${styles.center}`}>
        <h1 className="titre" style={{ fontSize: "var(--text-h2)" }}>
          {t("title")}
        </h1>
        <p className="lead muted">{t("text")}</p>
        <Button href="/" variant="encre" icon="arrow">
          {t("link")}
        </Button>
      </div>
    </section>
  );
}

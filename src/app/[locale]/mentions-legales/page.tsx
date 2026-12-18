import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import styles from "@/components/pages/Inner.module.css";
import { initLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await initLocale(params);
  return pageMetadata(locale, "legal", "/mentions-legales");
}

const blocs = ["editeur", "hebergeur", "credits", "donnees"] as const;

export default async function LegalPage({ params }: LocaleParams) {
  await initLocale(params);
  return <Legal />;
}

function Legal() {
  const t = useTranslations("Legal");
  return (
    <section className="section">
      <div className={`wrap ${styles.legal}`}>
        <h1 className="titre" style={{ fontSize: "var(--text-h2)" }}>
          {t("title")}
        </h1>
        {blocs.map((b) => (
          <div key={b}>
            <h2 className="titre">{t(`${b}.title`)}</h2>
            <p>{t(`${b}.text`)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

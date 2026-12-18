import type { Metadata } from "next";
import { useTranslations } from "next-intl";
import { BookShelf } from "@/components/jeu/BookShelf";
import styles from "@/components/pages/Inner.module.css";
import { PageHero } from "@/components/ui/PageHero";
import { initLocale, type LocaleParams } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await initLocale(params);
  return pageMetadata(locale, "ressources", "/ressources");
}

export default async function RessourcesPage({ params }: LocaleParams) {
  await initLocale(params);
  return <Ressources />;
}

function Ressources() {
  const t = useTranslations("Ressources");
  return (
    <>
      <PageHero
        label={t("label")}
        title={t("title")}
        lead={t("lead")}
        sigil="transfert"
      />
      <section id="ressources" className={`section ${styles.relative}`}>
        <div className="wrap">
          <BookShelf />
          <p className={`muted ${styles.spaced}`}>{t("licence")}</p>
        </div>
      </section>
    </>
  );
}

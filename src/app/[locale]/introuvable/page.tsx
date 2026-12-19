import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { initLocale, type LocaleParams } from "@/lib/locale";
import NotFound from "../not-found";

/**
 * The static export has no server to render `not-found.tsx` for unknown URLs,
 * so the 404 is exported as a page (`/fr/introuvable.html`) and CloudFront
 * serves it with a 404 status for any missing path (see `infra/`).
 */
export async function generateMetadata({
  params,
}: LocaleParams): Promise<Metadata> {
  const locale = await initLocale(params);
  const t = await getTranslations({ locale, namespace: "NotFound" });
  return { title: t("title"), robots: { index: false, follow: true } };
}

export default async function IntrouvablePage({ params }: LocaleParams) {
  await initLocale(params);
  return <NotFound />;
}

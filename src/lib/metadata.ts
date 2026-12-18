import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";
import { siteUrl } from "./site";

type PageKey = "univers" | "jeu" | "temple" | "ressources" | "legal";

/** Canonical URL + hreflang alternates for a path, in every locale. */
export function alternates(
  locale: Locale,
  href: string,
): Metadata["alternates"] {
  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, siteUrl + getPathname({ locale: l, href })]),
  );
  return {
    canonical: siteUrl + getPathname({ locale, href }),
    languages: { ...languages, "x-default": languages[routing.defaultLocale] },
  };
}

export async function pageMetadata(
  locale: Locale,
  key: PageKey,
  href: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Meta" });
  return {
    title: t(`${key}.title`),
    description: t(`${key}.description`),
    alternates: alternates(locale, href),
  };
}

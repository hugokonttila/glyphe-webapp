import type { MetadataRoute } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

const pages = [
  "/",
  "/univers",
  "/jeu",
  "/aventures/temple-ecarlate",
  "/ressources",
  "/mentions-legales",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((href) => {
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [
        locale,
        siteUrl + getPathname({ locale, href }),
      ]),
    );
    return {
      url: languages[routing.defaultLocale],
      alternates: { languages },
    };
  });
}

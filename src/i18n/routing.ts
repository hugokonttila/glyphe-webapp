import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  // French lives at `/`, English at `/en`.
  localePrefix: "as-needed",
  // No automatic redirect from Accept-Language while the English copy is a draft.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

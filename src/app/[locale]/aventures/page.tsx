import { redirect } from "@/i18n/navigation";
import { initLocale, type LocaleParams } from "@/lib/locale";

/** One adventure so far: the index goes straight to it. */
export default async function AventuresPage({ params }: LocaleParams) {
  const locale = await initLocale(params);
  redirect({ href: "/aventures/temple-ecarlate", locale });
}

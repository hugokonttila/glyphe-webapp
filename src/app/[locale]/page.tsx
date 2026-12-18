import { Bestiaire } from "@/components/home/Bestiaire";
import { CommentOnJoue } from "@/components/home/CommentOnJoue";
import { Hero } from "@/components/home/Hero";
import { Magie } from "@/components/home/Magie";
import { Peuples } from "@/components/home/Peuples";
import { Promesses } from "@/components/home/Promesses";
import { Ressources } from "@/components/home/Ressources";
import { Temple } from "@/components/home/Temple";
import { Univers } from "@/components/home/Univers";
import { StickyZone } from "@/components/ui/StickyZone";
import { initLocale, type LocaleParams } from "@/lib/locale";

export default async function HomePage({ params }: LocaleParams) {
  await initLocale(params);

  return (
    <>
      <StickyZone>
        <Hero />
        <Promesses />
        <Univers />
        <Peuples />
        <CommentOnJoue />
        <Magie />
        <Bestiaire />
        <Temple />
      </StickyZone>
      <Ressources />
    </>
  );
}

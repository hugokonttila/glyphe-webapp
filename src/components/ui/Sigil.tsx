import type { StaticImageData } from "next/image";
import a from "@/assets/art/glyphe_a.png";
import aBlanc from "@/assets/art/glyphe_a_blanc.png";
import feu from "@/assets/art/glyphe_feu.png";
import feuBlanc from "@/assets/art/glyphe_feu_blanc.png";
import transfert from "@/assets/art/glyphe_transfert.png";
import transfertBlanc from "@/assets/art/glyphe_transfert_blanc.png";
import vue from "@/assets/art/glyphe_vue.png";
import vueBlanc from "@/assets/art/glyphe_vue_blanc.png";
import { ArtImage } from "@/components/ui/ArtImage";
import styles from "./Sigil.module.css";

const sigils: Record<
  SigilName,
  { sombre: StaticImageData; clair: StaticImageData }
> = {
  vue: { sombre: vue, clair: vueBlanc },
  feu: { sombre: feu, clair: feuBlanc },
  transfert: { sombre: transfert, clair: transfertBlanc },
  a: { sombre: a, clair: aBlanc },
};

export type SigilName = "vue" | "feu" | "transfert" | "a";

type Props = {
  name: SigilName;
  /**
   * filigrane: faint watermark, decorative.
   * eveil: white lines with an Aurore glow that lights up as it scrolls in (Encre only).
   */
  mode?: "filigrane" | "eveil";
  /** Line colour: dark lines on Brume, white lines on Encre. */
  onDark?: boolean;
  /** Accessible name; omit for decoration. */
  alt?: string;
  sizes?: string;
  className?: string;
};

export function Sigil({
  name,
  mode = "filigrane",
  onDark = mode === "eveil",
  alt,
  sizes = "(max-width: 768px) 80vw, 560px",
  className,
}: Props) {
  const src = onDark ? sigils[name].clair : sigils[name].sombre;
  return (
    <ArtImage
      src={src}
      alt={alt ?? ""}
      aria-hidden={alt ? undefined : true}
      sizes={sizes}
      className={[styles.sigil, styles[mode], className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}

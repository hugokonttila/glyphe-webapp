import type { StaticImageData } from "next/image";

import cervide from "@/assets/art/cervide.png";
import couvBestiaire from "@/assets/art/couverture_bestiaire.png";
import couvCoeur from "@/assets/art/couverture_coeur.png";
import couvTemple from "@/assets/art/couverture_temple.png";
import fee from "@/assets/art/fee.png";
import fiche from "@/assets/art/fiche_perso.png";
import gardien from "@/assets/art/gardien.png";
import gobelin from "@/assets/art/gobelin.png";
import hybride from "@/assets/art/hybride.png";
import kutka from "@/assets/art/kutka.png";
import medeite from "@/assets/art/medeite.png";
import mycoides from "@/assets/art/mycoides.png";
import ombre from "@/assets/art/ombre.png";
import ursin from "@/assets/art/ursin.png";

/*
 * Structured game data. Text lives in messages/<locale>.json under the same ids;
 * this file only holds what does not change with the language.
 * Every fact traces back to the PDFs (see docs/specs).
 */

export const peuples = [
  { id: "arboreides", image: medeite },
  { id: "fees", image: fee },
  { id: "ombres", image: ombre },
  { id: "ursides", image: ursin },
  { id: "cervides", image: cervide },
  { id: "hybrides", image: hybride },
] as const satisfies readonly { id: string; image: StaticImageData }[];

export type PeupleId = (typeof peuples)[number]["id"];

export const creatures = [
  { id: "gardien", image: gardien, hauteur: 1 },
  { id: "mycoides", image: mycoides, hauteur: 0.42 },
  { id: "gobelin", image: gobelin, hauteur: 0.66 },
  { id: "kutka", image: kutka, hauteur: 0.8 },
] as const satisfies readonly {
  id: string;
  image: StaticImageData;
  /** display height relative to the tallest creature */
  hauteur: number;
}[];

export const difficultes = [
  { id: "nul", score: 0 },
  { id: "commun", score: 4 },
  { id: "heroique", score: 6 },
  { id: "grandiose", score: 8 },
  { id: "legendaire", score: 10 },
  { id: "mythique", score: 12 },
] as const;

export const magnitudes = [
  "commune",
  "heroique",
  "grandiose",
  "legendaire",
  "mythique",
] as const;

export const epoques = [
  { id: "an0" },
  { id: "traite" },
  { id: "nouvelEmpire", jouable: true },
  { id: "expeditions", aVenir: true },
  { id: "orbite" },
] as const satisfies readonly {
  id: string;
  jouable?: boolean;
  aVenir?: boolean;
}[];

/** The Module Cœur example (p.5): Commun 4+, rang 2, 3D6 → 5, 4, 2. */
export const exempleJet = { seuil: 4, rang: 2, des: [5, 4, 2] } as const;

export const ouvrages = [
  {
    id: "moduleCoeur",
    fichier: "glyphes-module-coeur.pdf",
    tailleMo: 29,
    image: couvCoeur,
  },
  {
    id: "bestiaire",
    fichier: "glyphes-bestiaire.pdf",
    tailleMo: 11,
    image: couvBestiaire,
  },
  {
    id: "temple",
    fichier: "glyphes-temple-ecarlate.pdf",
    tailleMo: 9,
    image: couvTemple,
  },
  {
    id: "fiche",
    fichier: "glyphes-fiche-personnage.pdf",
    tailleMo: 0.5,
    image: fiche,
    paysage: true,
  },
] as const satisfies readonly {
  id: string;
  fichier: string;
  tailleMo: number;
  image: StaticImageData;
  paysage?: boolean;
}[];

export type OuvrageId = (typeof ouvrages)[number]["id"];

export function ouvrage(id: OuvrageId) {
  const found = ouvrages.find((o) => o.id === id);
  if (!found) throw new Error(`Unknown ouvrage: ${id}`);
  return found;
}

import { Cormorant_Garamond, Limelight, Poppins } from "next/font/google";

/** Display voice: titles only. */
export const titre = Limelight({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-titre",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

/** Body voice. */
export const texte = Poppins({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-texte",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
});

/** In-world voice: quotes from characters and documents. */
export const recit = Cormorant_Garamond({
  weight: "500",
  style: "italic",
  subsets: ["latin", "latin-ext"],
  variable: "--font-recit",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "serif"],
});

export const fontVariables = `${titre.variable} ${texte.variable} ${recit.variable}`;

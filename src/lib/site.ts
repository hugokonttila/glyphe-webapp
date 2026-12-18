export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const navItems = [
  { key: "univers", href: "/univers" },
  { key: "jeu", href: "/jeu" },
  {
    key: "aventures",
    href: "/aventures/temple-ecarlate",
    section: "/aventures",
  },
  { key: "ressources", href: "/ressources" },
] as const;

/** TODO (spec §2 A2): real community links and newsletter provider. */
export const social = [
  { id: "discord", label: "Discord", href: "#" },
  { id: "instagram", label: "Instagram", href: "#" },
] as const;

export const newsletterAction = process.env.NEXT_PUBLIC_NEWSLETTER_ACTION ?? "";

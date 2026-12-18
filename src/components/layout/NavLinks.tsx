"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { navItems } from "@/lib/site";

type Props = {
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
};

/** Main navigation links, with aria-current on the active section. */
export function NavLinks({ className, linkClassName, onNavigate }: Props) {
  const t = useTranslations("Nav");
  const pathname = usePathname();

  return (
    <ul className={className}>
      {navItems.map((item) => {
        const section = "section" in item ? item.section : item.href;
        const current =
          pathname === section || pathname.startsWith(`${section}/`);
        return (
          <li key={item.key}>
            <Link
              href={item.href}
              className={linkClassName}
              aria-current={current ? "page" : undefined}
              onClick={onNavigate}
            >
              {t(item.key)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

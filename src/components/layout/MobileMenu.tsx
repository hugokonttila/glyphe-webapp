"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import {
  Button,
  Dialog,
  DialogTrigger,
  Modal,
  ModalOverlay,
} from "react-aria-components";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";
import { LanguageSwitch } from "./LanguageSwitch";
import styles from "./MobileMenu.module.css";
import { NavLinks } from "./NavLinks";

/** Full-screen ink menu for small screens (React Aria handles focus, Escape and scroll lock). */
export function MobileMenu() {
  const t = useTranslations("Nav");
  const [isOpen, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <DialogTrigger isOpen={isOpen} onOpenChange={setOpen}>
      <Button className={styles.toggle} aria-label={t("menuOpen")}>
        <MenuIcon />
      </Button>
      <ModalOverlay className={styles.overlay} isDismissable>
        <Modal className={styles.modal}>
          <Dialog className={styles.dialog} aria-label={t("menuTitle")}>
            <div className={styles.top}>
              <span className={`titre ${styles.wordmark}`}>Glyphes</span>
              <Button
                slot="close"
                className={styles.toggle}
                aria-label={t("menuClose")}
              >
                <CloseIcon />
              </Button>
            </div>
            <nav aria-label={t("label")}>
              <NavLinks
                className={styles.links}
                linkClassName={`titre ${styles.link}`}
                onNavigate={close}
              />
            </nav>
            <div className={styles.bottom}>
              <Link href="/ressources" className={styles.cta} onClick={close}>
                {t("cta")}
              </Link>
              <LanguageSwitch className={styles.lang} onNavigate={close} />
            </div>
          </Dialog>
        </Modal>
      </ModalOverlay>
    </DialogTrigger>
  );
}

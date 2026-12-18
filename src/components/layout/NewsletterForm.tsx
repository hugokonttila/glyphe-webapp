"use client";

import { useLocale, useTranslations } from "next-intl";
import type { FormEvent } from "react";
import {
  Button,
  FieldError,
  Form,
  I18nProvider,
  Input,
  Label,
  TextField,
} from "react-aria-components";
import { newsletterAction } from "@/lib/site";
import styles from "./NewsletterForm.module.css";

/**
 * Plain form POST to the newsletter provider (no backend of our own).
 * TODO (spec §2 A2): set NEXT_PUBLIC_NEWSLETTER_ACTION once the provider is chosen.
 */
export function NewsletterForm() {
  const t = useTranslations("Newsletter");
  const locale = useLocale();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (!newsletterAction) {
      event.preventDefault();
      console.warn(
        "NEXT_PUBLIC_NEWSLETTER_ACTION is not set: newsletter form is inactive.",
      );
    }
  }

  return (
    <I18nProvider locale={locale}>
      <Form
        className={styles.form}
        action={newsletterAction || undefined}
        method="post"
        onSubmit={handleSubmit}
      >
        <TextField
          name="email"
          type="email"
          isRequired
          autoComplete="email"
          className={styles.field}
        >
          <Label className="visually-hidden">{t("label")}</Label>
          <div className={styles.row}>
            <Input className={styles.input} placeholder={t("placeholder")} />
            <Button type="submit" className={styles.submit}>
              {t("submit")}
            </Button>
          </div>
          <FieldError className={styles.error} />
        </TextField>
      </Form>
    </I18nProvider>
  );
}

"use client";

import { usePathname } from "next/navigation";
import { localPath, LOCALE_LABELS, LOCALES, type Locale } from "./i18n";

export function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const path = usePathname().replace(/^\/(en|id)(?=\/|$)/, "") || "/";

  return (
    <div role="group" aria-label={label} className="flex items-center gap-2 border border-border px-3.5 py-2 text-sm">
      {LOCALES.map((language, i) => (
        <span key={language} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="h-3.5 w-px bg-border" />}
          <a
            href={localPath(language, path)}
            hrefLang={language}
            lang={language}
            aria-current={locale === language ? "page" : undefined}
            className={locale === language
              ? "font-semibold text-ink underline underline-offset-4"
              : "text-muted transition-colors hover:text-ink"}
          >
            {LOCALE_LABELS[language]}
          </a>
        </span>
      ))}
    </div>
  );
}

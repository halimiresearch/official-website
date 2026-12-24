"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/i18n";

export function ThemeSelect({ locale }: { locale: Locale }) {
  const select = useRef<HTMLSelectElement>(null);
  const id = locale === "id";

  useEffect(() => {
    if (select.current) select.current.value = document.documentElement.dataset.theme || "system";
  }, []);

  return (
    <select
      data-theme-picker
      ref={select}
      aria-label={id ? "Tema" : "Theme"}
      className="min-h-10 cursor-pointer border-b border-border bg-paper px-1 text-sm text-muted hover:border-ink hover:text-ink"
      onChange={(event) => {
        const value = event.target.value;
        document.documentElement.dataset.theme = value;
        for (const picker of document.querySelectorAll<HTMLSelectElement>("[data-theme-picker]")) {
          picker.value = value;
        }
        try {
          localStorage.setItem("hr-theme", value);
        } catch {
          // The selection still applies to this document when storage is blocked.
        }
      }}
    >
      <option value="system">{id ? "Sistem" : "System"}</option>
      <option value="light">{id ? "Terang" : "Light"}</option>
      <option value="dark">{id ? "Gelap" : "Dark"}</option>
    </select>
  );
}

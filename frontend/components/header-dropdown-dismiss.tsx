"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function HeaderDropdownDismiss() {
  const path = usePathname();
  useEffect(() => {
    for (const link of document.querySelectorAll<HTMLAnchorElement>("header nav a[href]")) {
      if (link.pathname === path && !link.hash) link.setAttribute("aria-current", "page");
      else if (path.startsWith(link.pathname + "/")) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }, [path]);

  useEffect(() => {
    const open = () => document.querySelector<HTMLDetailsElement>("header details[open]");
    const dismiss = (event: Event) => {
      const menu = open();
      if (!menu || !(event.target instanceof Element)) return;
      if (!menu.contains(event.target) || event.target.closest("a")) {
        menu.open = false;
      }
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const menu = open();
      if (!menu) return;
      menu.open = false;
      menu.querySelector("summary")?.focus();
    };

    document.addEventListener("click", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return null;
}

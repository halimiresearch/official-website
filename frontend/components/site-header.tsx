import { localPath } from "@/lib/i18n";
import Link from "next/link";
import { LanguageSwitch } from "@/lib/language-switch";
import { ThemeSelect } from "./theme";
import type { Dictionary } from "@/lib/dictionary";
import { LogoMark } from "./logo-mark";
import { SiteSearch } from "./site-search";
import { companyPages } from "@/content/company";
import { getAllNotes } from "@/lib/notes";

function Chevron() {
  return (
    <svg
      viewBox="0 0 10 6"
      aria-hidden="true"
      className="h-1.5 w-2.5 transition-transform group-open:rotate-180"
    >
      <path
        d="M1 1l4 4 4-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SiteHeader({
  dict,
}: {
  dict: Dictionary;
}) {
  const lang = dict.locale;
  const entries = [
    { href: "/", title: dict.footer.home },
    { href: "/about", title: dict.about.index, keywords: dict.about.title },
    { href: "/products", title: dict.footer.products },
    { href: "/notes", title: dict.notes.title },
    { href: "/careers", title: dict.footer.careers },
    { href: "/contact", title: dict.footer.contact },
    ...dict.focus.map(f => ({ href: "/research/" + f.slug, title: f.title, keywords: f.description })),
    ...dict.products.items.map(p => ({ href: "/products/" + p.slug, title: p.name, keywords: p.tagline + " " + p.language })),
    ...getAllNotes(lang).map(n => ({ href: "/notes/" + n.slug, title: n.title, keywords: [n.description, ...n.tags].join(" ") })),
    ...Object.entries(companyPages(lang)).map(([slug, page]) => ({ href: "/" + slug, title: page.title, keywords: page.entries.map(e => e.heading).join(" ") })),
  ].map(item => ({ ...item, href: localPath(lang, item.href) }));
  return (
    <header className="relative border-b border-border bg-paper">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-1 px-4 py-3 sm:gap-3 sm:px-8 sm:py-4">
        <Link
          href={localPath(dict.locale, "/")}
          className="brand-link flex items-center gap-2.5"
          prefetch={false}
          aria-label={dict.brand.homeAria}
        >
          <span className="text-lg font-bold tracking-tight text-ink">
            {dict.brand.wordmark}
          </span>
          <LogoMark className="h-6 w-6 text-accent" />
        </Link>

        {/* Desktop nav with dropdown groups */}
        <nav
          aria-label={dict.header.primaryAria}
          className="hidden items-center gap-5 xl:gap-9 lg:flex"
        >
          {dict.header.nav.map((group) => (
            <details name="primary" key={group.label} className="group relative">
              <summary className="flex cursor-pointer list-none items-center gap-1.5 py-2 text-sm font-medium text-muted transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
                {group.label}
                <Chevron />
              </summary>
              <div className="absolute top-full left-1/2 z-20 w-72 -translate-x-1/2 pt-2">
                <ul className="border border-border bg-paper py-2">
                  {group.children.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={localPath(dict.locale, item.href)}
                        className="block px-5 py-3 transition-colors hover:bg-surface"
                      >
                        <span className="text-sm font-semibold text-ink">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-5 text-muted">
                          {item.description}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <SiteSearch entries={entries} id={lang === "id"} />
          <div className="hidden items-center gap-3 lg:flex">
            <LanguageSwitch locale={dict.locale} label={dict.header.languageAria} />
            <ThemeSelect locale={dict.locale} />
          </div>
        </div>

        {/* Mobile nav */}
        <details name="primary" className="group lg:hidden">
          <summary
            className="inline-flex min-h-10 cursor-pointer list-none items-center gap-2 border border-border px-4 text-sm font-semibold text-ink transition-colors hover:border-ink [&::-webkit-details-marker]:hidden"
          >
            <span className="group-open:hidden">{dict.header.menu}</span>
            <span className="hidden group-open:inline">{dict.header.close}</span>
          </summary>
          <nav
            aria-label={dict.header.mobileAria}
            className="absolute inset-x-0 top-full z-20 max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-border bg-paper"
          >
            {dict.header.nav.map((group) => (
              <div key={group.label} className="border-t border-border">
                <p className="px-6 pt-4 pb-1 text-xs font-bold tracking-[0.18em] text-faint uppercase">
                  {group.label}
                </p>
                {group.children.map((item) => (
                  <Link
                    key={item.href}
                    href={localPath(dict.locale, item.href)}
                    className="block px-6 py-2.5 text-sm font-medium text-ink"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="pb-3" />
              </div>
            ))}
            <div className="flex flex-wrap items-center gap-4 border-t border-border px-6 py-4">
              <LanguageSwitch locale={dict.locale} label={dict.header.languageAria} />
              <ThemeSelect locale={dict.locale} />
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}

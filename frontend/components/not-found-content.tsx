"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import type { Dictionary } from "@/lib/dictionary";
import { localPath, type Locale } from "@/lib/i18n";
import { LogoMark } from "./logo-mark";

type Props = Record<Locale, Dictionary["notFound"]> & { wordmark: string };

const subscribe = () => () => {};

export function NotFoundContent(props: Props) {
  const path = usePathname();
  // Next serves one static 404 for both languages.
  const locale = useSyncExternalStore<Locale>(
    subscribe,
    () => path.startsWith("/id/") ? "id" : "en",
    () => "en",
  );
  const copy = props[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <div className="mx-auto flex min-h-svh max-w-6xl flex-col px-6 sm:px-10">
      <header className="border-b border-border py-6 text-lg font-bold tracking-tight">
        {props.wordmark}
      </header>
      <main className="grid flex-1 content-center items-center gap-12 py-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <div aria-hidden="true" className="flex justify-center text-[min(38vw,15rem)] leading-none font-bold tracking-tighter lg:text-[22vw] xl:text-[17rem]">
          4<span className="relative">0<LogoMark className="absolute top-[53%] left-[55%] size-[0.25em] -translate-x-1/2 -translate-y-1/2 text-accent" /></span>4
        </div>
        <div className="mx-auto max-w-md text-center lg:text-left">
          <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
            <span className="sr-only">404. </span>{copy.title}
          </h1>
          <p className="mt-4 leading-7 text-muted">{copy.body}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-7 lg:justify-start">
            <a href={localPath(locale, "/")} className="inline-flex min-h-12 items-center bg-ink px-6 text-sm font-semibold text-paper hover:bg-accent active:bg-accent-deep">
              {copy.home}
            </a>
            <a href={localPath(locale, "/notes")} className="inline-flex min-h-12 items-center text-sm font-semibold underline underline-offset-4 hover:text-accent active:text-accent-deep">
              {copy.notes}
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}

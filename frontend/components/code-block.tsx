"use client";

import { usePathname } from "next/navigation";
import { useRef, type ComponentProps } from "react";
import { CopyButton } from "./copy-button";

export function CodeBlock(props: ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);
  const id = usePathname().startsWith("/id/");
  return (
    <div className="mt-6">
      <div className="flex justify-end print:hidden">
        <CopyButton text={() => ref.current?.textContent || ""} id={id} label={id ? "Salin kode" : "Copy code"} />
      </div>
      <pre ref={ref} tabIndex={0} className="overflow-x-auto border border-border bg-surface p-5 text-sm leading-7" {...props} />
    </div>
  );
}

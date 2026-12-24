"use client";

import Image from "next/image";
import { useRef, useState } from "react";

export function Preview({ src, title, height, id, hero = false }: {
  src: string; title: string; height: number; id: boolean; hero?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  return (
    <div className="min-w-0">
      <a href={src} className="group block text-sm text-muted hover:text-accent"
        onClick={event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          ref.current?.showModal();
        }}>
        <Image sizes="(min-width: 1280px) 705px, (min-width: 1024px) 56vw, 96vw"
          loading={hero ? "eager" : "lazy"} fetchPriority={hero ? "high" : "auto"}
          width={1440} height={height} src={src} alt={title}
          className="mb-3 w-full border border-border group-hover:border-accent" />
        {title} · {id ? "Perbesar" : "Enlarge"}
      </a>
      <dialog ref={ref} aria-label={title} onClose={() => setZoom(false)}
        className="m-auto w-fit max-w-[96vw] bg-paper p-3 text-ink backdrop:bg-black/80">
        <div className="flex justify-end gap-6 text-sm">
          <button className="min-h-11 hover:text-accent" onClick={() => setZoom(!zoom)}>
            {zoom ? (id ? "Sesuaikan" : "Fit to screen") : "100%"}
          </button>
          <button className="min-h-11 hover:text-accent" onClick={() => ref.current?.close()}>{id ? "Tutup" : "Close"}</button>
        </div>
        <div className="max-h-[74dvh] max-w-[88vw] overflow-auto" tabIndex={0}>
          <Image unoptimized width={1440} height={height} src={src} alt={title}
            className={zoom ? "max-w-none" : "max-h-[74dvh] w-auto object-contain"} />
        </div>
      </dialog>
    </div>
  );
}

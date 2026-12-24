"use client";

import { useState } from "react";
import { CopyButton } from "./copy-button";

export function ShareArticle({ title, url, id }: { title: string; url: string; id: boolean }) {
  const [failed, setFailed] = useState(false);
  const mail = "mailto:?subject=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(url);
  return (
    <div className="mt-8 flex flex-wrap items-center gap-x-6 text-sm font-semibold print:hidden">
      <CopyButton id={id} text={url} label={id ? "Salin tautan" : "Copy link"} />
      <a href={mail} className="py-3 underline underline-offset-4 hover:text-accent"
        onClick={async event => {
          if (!navigator.share) return;
          event.preventDefault();
          try {
            await navigator.share({ title, url });
          } catch (error) {
            if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true);
          }
        }}>{id ? "Bagikan artikel" : "Share article"}</a>
      {failed && <p role="status">{id ? "Gagal membagikan. Salin tautan di atas." : "Sharing failed. Copy the link above."}</p>}
    </div>
  );
}

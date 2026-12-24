"use client";

import { useRef, useState } from "react";

export function CopyButton({ text, label, id }: { text: string | (() => string); label: string; id: boolean }) {
  const [status, setStatus] = useState("");
  const timeout = useRef<number>(0);

  async function copy() {
    clearTimeout(timeout.current);
    try {
      await navigator.clipboard.writeText(typeof text === "function" ? text() : text);
      setStatus(id ? "Tersalin" : "Copied");
    } catch {
      setStatus(id ? "Pilih teks dan salin manual" : "Select the text and copy manually");
    }
    timeout.current = window.setTimeout(() => setStatus(""), 3000);
  }

  return (
    <button type="button" onClick={copy} className="min-h-11 text-left text-sm font-semibold underline underline-offset-4 hover:text-accent">
      <span aria-live="polite">{status || label}</span>
    </button>
  );
}

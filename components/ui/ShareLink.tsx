"use client";

import { useState } from "react";

export function ShareLink({ id, title }: { id: string; title: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <a className="section-share" href={`#${id}`} aria-label={`Share ${title}`}
      onClick={async (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const url = new URL(event.currentTarget.href);
        url.search = "";
        try {
          if (navigator.share) {
            await navigator.share({ title, url: url.href });
          } else {
            await navigator.clipboard.writeText(url.href);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
          }
        } catch (error) {
          if (error instanceof DOMException && error.name === "AbortError") return;
          window.prompt("Copy this link", url.href);
        }
      }}>
      <span aria-live="polite">{copied ? "Copied ✓" : "Share ↗"}</span>
    </a>
  );
}

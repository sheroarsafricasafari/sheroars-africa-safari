"use client";

import { useState } from "react";
import { Copy, Printer, Share2 } from "lucide-react";

export default function ArticleActions({ title }: { title: string }) {
  const [message, setMessage] = useState("");

  async function copyLink() {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied");
    } catch {
      window.prompt("Copy this guide link", url);
      setMessage("Use the dialog to copy the link");
    }
  }

  async function shareLink() {
    if (!navigator.share) {
      await copyLink();
      return;
    }
    try {
      await navigator.share({ title, url: window.location.href });
      setMessage("Share menu opened");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      await copyLink();
    }
  }

  return (
    <div className="kili-guide-print-hide flex flex-wrap items-center gap-2">
      <button type="button" onClick={() => void shareLink()} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-sand bg-white px-4 text-sm font-semibold text-earth hover:border-gold"><Share2 aria-hidden="true" size={15} />Share</button>
      <button type="button" onClick={() => void copyLink()} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-sand bg-white px-4 text-sm font-semibold text-earth hover:border-gold"><Copy aria-hidden="true" size={15} />Copy link</button>
      <button type="button" onClick={() => window.print()} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-sand bg-white px-4 text-sm font-semibold text-earth hover:border-gold"><Printer aria-hidden="true" size={15} />Print</button>
      <span className="sr-only" aria-live="polite">{message}</span>
    </div>
  );
}

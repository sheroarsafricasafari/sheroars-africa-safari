"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown>>;
  }
}

export default function GoogleTagManager() {
  useEffect(() => {
    if (document.getElementById("google-tag-manager")) return;

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

    const script = document.createElement("script");
    script.id = "google-tag-manager";
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtm.js?id=GTM-P5FLXHXF";
    document.head.appendChild(script);
  }, []);

  return null;
}

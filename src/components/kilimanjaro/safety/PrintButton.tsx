"use client";

import { Printer } from "lucide-react";

export default function SafetyPrintButton() {
  return <button type="button" onClick={() => window.print()} className="print:hidden inline-flex min-h-11 items-center gap-2 rounded-full border border-terracotta px-4 text-sm font-semibold text-terracotta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"><Printer aria-hidden="true" size={16} />Print checklist</button>;
}

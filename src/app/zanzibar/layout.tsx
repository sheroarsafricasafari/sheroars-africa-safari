import type { ReactNode } from "react";
import "@/styles/zanzibar.css";

export default function ZanzibarLayout({ children }: { children: ReactNode }) {
  return <div data-theme="zanzibar" className="zanzibar-root">{children}</div>;
}

import { ViewTransition, type ReactNode } from "react";

const directional = {
  "nav-forward": "nav-forward",
  "nav-back": "nav-back",
  "sheet-forward": "sheet-forward",
  default: "none",
};

export function navTransition(href: string) {
  return href.startsWith("/cv-resume") || href.startsWith("/journal")
    ? ["nav-forward"]
    : ["nav-back"];
}

export const sheetForwardTransition = ["sheet-forward"] as const;

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={directional} exit={directional} default="none">
      {children}
    </ViewTransition>
  );
}

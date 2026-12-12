"use client";

import { useEffect } from "react";

const MOBILE_QUERY = "(max-width: 767px)";

function syncNavBorder() {
  const nav = document.querySelector<HTMLElement>(".site-nav");
  if (!nav) return;

  const mobile = window.matchMedia(MOBILE_QUERY).matches;
  nav.classList.remove("site-nav--edge-red", "site-nav--edge-black");

  if (!mobile) return;

  const sections = document.querySelectorAll<HTMLElement>("[data-nav-edge]");
  if (!sections.length) return;

  const marker = nav.getBoundingClientRect().bottom;
  let edge: "red" | "black" = "red";

  for (const section of sections) {
    const { top, bottom } = section.getBoundingClientRect();
    if (top <= marker && bottom > marker) {
      edge = section.dataset.navEdge === "black" ? "black" : "red";
      break;
    }
  }

  nav.classList.add(
    edge === "black" ? "site-nav--edge-black" : "site-nav--edge-red",
  );
}

export function NavBorderSync() {
  useEffect(() => {
    const onChange = () => syncNavBorder();

    onChange();
    window.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange, { passive: true });

    const mq = window.matchMedia(MOBILE_QUERY);
    mq.addEventListener("change", onChange);

    return () => {
      window.removeEventListener("scroll", onChange);
      window.removeEventListener("resize", onChange);
      mq.removeEventListener("change", onChange);
      document
        .querySelector(".site-nav")
        ?.classList.remove("site-nav--edge-red", "site-nav--edge-black");
    };
  }, []);

  return null;
}
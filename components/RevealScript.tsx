"use client";

import { useEffect } from "react";

/**
 * Adds the fade-in-on-scroll behaviour to every [data-reveal] element.
 * Additive by design — see the note in globals.css.
 */
export default function RevealScript() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    let io: IntersectionObserver | null = null;
    let safety: number | undefined;

    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (!els.length) return;

    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io?.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );

    els.forEach((el) => {
      el.classList.add("pre");
      io?.observe(el);
    });

    // never leave content hidden
    safety = window.setTimeout(
      () => els.forEach((el) => el.classList.add("in")),
      2200
    );

    return () => {
      io?.disconnect();
      if (safety) window.clearTimeout(safety);
    };
  }, []);

  return null;
}

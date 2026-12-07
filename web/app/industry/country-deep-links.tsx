"use client";

import { useEffect } from "react";

export function CountryDeepLinks({ country }: { country: string }) {
  useEffect(() => {
    let frame = 0;
    const reveal = () => {
      const id = location.hash.slice(1);
      if (!id.startsWith(`${country}-`)) return;
      const target = document.getElementById(id);
      if (!target) return;
      for (let element: HTMLElement | null = target; element; element = element.parentElement) {
        if (element instanceof HTMLDetailsElement) element.open = true;
      }
      const focus = target instanceof HTMLDetailsElement ? target.querySelector("summary") ?? target : target;
      if (!focus.hasAttribute("tabindex")) focus.tabIndex = -1;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        focus.focus({ preventScroll: true });
        target.scrollIntoView({ block: "start" });
      });
    };
    const repeatLink = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest("a")?.getAttribute("href") === location.hash) reveal();
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    document.addEventListener("click", repeatLink);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", reveal);
      document.removeEventListener("click", repeatLink);
    };
  }, [country]);

  return null;
}

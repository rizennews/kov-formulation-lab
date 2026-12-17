"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 500);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={scrollTop}
      aria-label="Scroll to top"
      className="fixed right-4 bottom-4 z-40 flex size-11 items-center justify-center rounded-full border border-espresso/15 bg-background/95 text-espresso shadow-sm backdrop-blur transition hover:bg-taupe focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
    >
      <ArrowUp className="size-5" aria-hidden="true" />
    </button>
  );
}

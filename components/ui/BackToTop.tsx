"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 600);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function goToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <button
      type="button"
      onClick={goToTop}
      aria-label="Volver al inicio"
      title="Volver al inicio"
      className={`
        fixed right-5 bottom-5 z-60
        flex h-12 w-12 items-center justify-center
        rounded-full
        border border-white/10
        bg-[#0b0d0a]
        text-(--lime)
        shadow-[0_8px_30px_rgba(0,0,0,0.24)]
        transition-all duration-300
        hover:-translate-y-1
        hover:bg-[#151814]
        md:right-7 md:bottom-7
        ${
          visible
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }
      `}
    >
      <ArrowUp
        size={20}
        strokeWidth={2.4}
      />
    </button>
  );
}
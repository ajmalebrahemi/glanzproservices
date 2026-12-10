"use client";

import { useEffect, useState, type ReactNode } from "react";

export function StickyBar({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-navy-950 ${
        scrolled ? "border-white/10" : "border-transparent"
      }`}
    >
      {children}
    </header>
  );
}

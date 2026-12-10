"use client";

import { ChevronRight } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { mainNavigation } from "@/content/navigation";
import { site } from "@/content/site";
import { NavLink } from "@/components/layout/NavLink";
import { buttonClasses } from "@/components/ui/Button";

export function MobileMenu() {
  const pathname = usePathname();
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    panelRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const root = rootRef.current;
      if (!root) {
        return;
      }

      const focusable = Array.from(
        root.querySelectorAll<HTMLElement>("a[href], button"),
      );
      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div ref={rootRef} className="xl:hidden">
      <button
        ref={buttonRef}
        type="button"
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-white transition-[background-color,transform] duration-200 hover:bg-white/10 active:scale-90"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Menü schließen" : "Menü öffnen"}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="menu-icon" data-open={open} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      <nav
        ref={panelRef}
        id={panelId}
        aria-label="Mobilnavigation"
        aria-hidden={!open}
        inert={open ? undefined : true}
        tabIndex={-1}
        className={`mobile-menu fixed inset-x-0 top-16 bottom-24 z-40 overflow-y-auto bg-white px-5 py-6 shadow-[0_18px_40px_rgba(16,30,48,0.06)] outline-none ${
          open ? "is-open" : ""
        }`}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) {
            window.setTimeout(() => setOpen(false), 0);
          }
        }}
      >
        <ul className="flex flex-col">
          {mainNavigation.map((item) => (
            <li key={item.href} className="mobile-menu-item border-b border-line">
              <NavLink
                href={item.href}
                className="group/item relative -mx-2 flex min-h-12 items-center justify-between gap-4 rounded-md px-2 py-2.5 font-display text-lg font-semibold leading-snug text-navy-950 transition-colors duration-200 hover:bg-lime-100 hover:text-lime-700 active:bg-lime-100 aria-[current=page]:text-lime"
              >
                <span className="transition-transform duration-200 ease-out group-hover/item:translate-x-1.5 group-active/item:translate-x-2">
                  {item.label}
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="size-5 shrink-0 text-navy-800 opacity-0 transition-[opacity,transform] duration-200 group-hover/item:translate-x-0.5 group-hover/item:opacity-100"
                />
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="mobile-menu-foot mt-8 flex flex-col gap-3">
          <a
            href={site.phoneHref}
            className="inline-flex min-h-11 items-center font-semibold text-navy-950"
          >
            {site.phoneDisplay}
          </a>
          <a
            href="/angebot"
            className={buttonClasses("primary")}
          >
            Kostenloses Angebot
          </a>
        </div>
      </nav>
    </div>
  );
}

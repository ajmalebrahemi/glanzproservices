import { Suspense } from "react";
import Link from "next/link";
import { mainNavigation } from "@/content/navigation";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavLink } from "@/components/layout/NavLink";
import { StickyBar } from "@/components/layout/StickyBar";
import { Logo } from "@/components/layout/Logo";

const desktopLinkClass =
  "inline-flex min-h-11 shrink-0 items-center whitespace-nowrap text-sm font-semibold text-white transition-colors duration-200 hover:text-lime aria-[current=page]:text-lime 2xl:text-[0.95rem]";

function DesktopNav() {
  return (
    <nav aria-label="Hauptnavigation" className="hidden min-w-0 flex-1 xl:flex xl:justify-center">
      <ul className="flex items-center justify-center gap-x-4 whitespace-nowrap 2xl:gap-x-6">
        {mainNavigation.map((item) => (
          <li key={item.href}>
            <NavLink href={item.href} className={desktopLinkClass}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function DesktopNavFallback() {
  return (
    <nav aria-label="Hauptnavigation" className="hidden min-w-0 flex-1 xl:flex xl:justify-center">
      <ul className="flex items-center justify-center gap-x-4 whitespace-nowrap 2xl:gap-x-6">
        {mainNavigation.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={desktopLinkClass}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Header() {
  return (
    <StickyBar>
      <Container className="flex h-16 items-center gap-4 !px-4 sm:!px-6 xl:max-w-none xl:gap-6 xl:!px-8">
        <Link href="/" aria-label={`${site.brand}, Startseite`} className="shrink-0">
          <Logo tone="light" />
        </Link>
        <Suspense fallback={<DesktopNavFallback />}>
          <DesktopNav />
        </Suspense>
        <div className="ml-auto flex shrink-0 items-center gap-3">
          <a
            href={site.phoneHref}
            className="hidden min-h-11 items-center text-sm font-semibold text-white md:inline-flex sm:text-base"
          >
            {site.phoneDisplay}
          </a>
          <Button href="/angebot" className="!px-3">
            <span className="xl:hidden">Angebot</span>
            <span className="hidden xl:inline">Kostenloses Angebot</span>
          </Button>
          <Suspense
            fallback={<div className="h-11 w-11 xl:hidden" aria-hidden="true" />}
          >
            <MobileMenu />
          </Suspense>
        </div>
      </Container>
    </StickyBar>
  );
}

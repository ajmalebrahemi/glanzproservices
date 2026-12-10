import Link from "next/link";
import { legalNavigation, mainNavigation } from "@/content/navigation";
import { site } from "@/content/site";
import { BusinessHours } from "@/components/contact/BusinessHours";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/layout/Logo";
import { SocialLinks } from "@/components/layout/SocialLinks";

export function Footer() {
  return (
    <footer className="bg-navy-950 text-paper">
      <Container className="grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link href="/" aria-label={`${site.brand}, Startseite`}>
            <Logo tone="light" />
          </Link>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-paper/80">
            {site.slogan} Reinigung und Service für Privathaushalte und
            Unternehmen in {site.city} und Umgebung.
          </p>
        </div>
        <div className="md:col-span-4">
          <h2 className="text-sm font-semibold text-paper">Kontakt</h2>
          <address className="mt-4 space-y-2 text-base not-italic leading-relaxed text-paper/80">
            <p>{site.owner}</p>
            <p>
              {site.street}
              <br />
              {site.postalCode} {site.city}
            </p>
            <p>
              <a
                href={site.phoneHref}
                className="inline-flex min-h-11 items-center text-paper hover:underline"
              >
                {site.phoneDisplay}
              </a>
            </p>
            <BusinessHours />
          </address>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-sm font-semibold text-paper">Seiten</h2>
          <ul className="mt-4 space-y-2">
            {mainNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-paper/80 hover:text-paper"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/angebot"
                className="inline-flex min-h-11 items-center text-paper/80 hover:text-paper"
              >
                Angebot
              </Link>
            </li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="text-sm font-semibold text-paper">Social Media</h2>
          <SocialLinks />
          <nav aria-label="Rechtliches" className="mt-8">
            <ul className="space-y-2">
              {legalNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-paper/80 hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
      <div className="border-t border-white/15">
        <Container className="py-6 text-sm text-paper/70">
          <p>© 2026 {site.name}</p>
        </Container>
      </div>
    </footer>
  );
}

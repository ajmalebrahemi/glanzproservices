import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  description: "Diese Adresse gibt es auf der Website von GlanzProServices nicht.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Container className="py-24 sm:py-32">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-navy-950 sm:text-5xl">
        Diese Seite gibt es nicht.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-muted">
        Die Adresse ist unbekannt oder wurde verschoben.
      </p>
      <Button href="/" className="mt-8">
        Zur Startseite
      </Button>
    </Container>
  );
}

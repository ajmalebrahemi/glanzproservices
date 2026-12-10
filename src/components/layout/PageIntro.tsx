import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/seo/Breadcrumbs";
import { Container } from "@/components/ui/Container";

export function PageIntro({
  eyebrow,
  title,
  children,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
  crumbs?: readonly Crumb[];
}) {
  return (
    <header className="border-b border-line">
      <Container className="py-16 sm:py-20">
        {crumbs ? <Breadcrumbs items={crumbs} /> : null}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-medium leading-[1.08] tracking-tight text-navy-950 sm:text-5xl">
          {title}
        </h1>
        <div className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {children}
        </div>
      </Container>
    </header>
  );
}

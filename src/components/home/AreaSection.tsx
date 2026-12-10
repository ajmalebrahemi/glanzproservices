import { LocationMap } from "@/components/home/LocationMap";
import { Container } from "@/components/ui/Container";

export function AreaSection() {
  return (
    <section aria-labelledby="gebiet-heading" className="border-b border-line">
      <Container className="py-16 sm:py-20">
        <LocationMap />
      </Container>
    </section>
  );
}

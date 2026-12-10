import { services } from "@/content/services";
import { ServiceCard } from "@/components/services/ServiceCard";

export function ServiceGrid() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {services.map((service) => (
        <li key={service.slug} className="min-w-0">
          <ServiceCard service={service} />
        </li>
      ))}
    </ul>
  );
}

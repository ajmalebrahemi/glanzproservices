import {
  AppWindow,
  Briefcase,
  Building,
  CalendarClock,
  Droplets,
  Snowflake,
  Sparkles,
  Sun,
  Truck,
  Warehouse,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { Service } from "@/content/services";

export const serviceIcons: Record<Service["icon"], LucideIcon> = {
  window: AppWindow,
  sparkles: Sparkles,
  briefcase: Briefcase,
  calendar: CalendarClock,
  building: Building,
  warehouse: Warehouse,
  snowflake: Snowflake,
  droplets: Droplets,
  sun: Sun,
  wrench: Wrench,
  truck: Truck,
};

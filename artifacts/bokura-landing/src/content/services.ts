import { coreServices } from "./services-core";
import { specializedServices } from "./services-specialized";
import type { ServiceDefinition } from "./types";

export const ALL_SERVICES: ServiceDefinition[] = [
  ...coreServices,
  ...specializedServices,
];

export const PUBLISHED_SERVICES: ServiceDefinition[] = ALL_SERVICES.filter(
  (s) => s.status === "published",
);

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return PUBLISHED_SERVICES.find((s) => s.slug === slug);
}

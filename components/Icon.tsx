import {
  Bean,
  Citrus,
  Coffee,
  Compass,
  Cookie,
  Droplet,
  Flame,
  Flower,
  Grape,
  Handshake,
  Leaf,
  Nut,
  PackageOpen,
  Plane,
  Soup,
  Sparkles,
  Wheat,
  Fish,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/lib/data";

const map = {
  leaf: Leaf,
  citrus: Citrus,
  soup: Soup,
  bean: Bean,
  flame: Flame,
  cookie: Cookie,
  wheat: Wheat,
  fish: Fish,
  sparkles: Sparkles,
  droplet: Droplet,
  nut: Nut,
  coffee: Coffee,
  grape: Grape,
  flower: Flower,
  compass: Compass,
  handshake: Handshake,
  plane: Plane,
  package: PackageOpen,
};

export type AnyIcon = IconName | "compass" | "handshake" | "plane" | "package";

export function Icon({ name, ...props }: { name: AnyIcon } & LucideProps) {
  const C = map[name];
  return <C aria-hidden="true" {...props} />;
}

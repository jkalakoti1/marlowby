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
  Sparkles,
  Wheat,
  Music,
  Map as MapIcon,
  Palette,
  Ticket,
  Gem,
  Shell,
  Coins,
  Store,
  HeartHandshake,
  Recycle,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/lib/data";

const map = {
  leaf: Leaf,
  citrus: Citrus,
  bean: Bean,
  flame: Flame,
  cookie: Cookie,
  wheat: Wheat,
  sparkles: Sparkles,
  droplet: Droplet,
  nut: Nut,
  coffee: Coffee,
  grape: Grape,
  flower: Flower,
  music: Music,
  map: MapIcon,
  palette: Palette,
  ticket: Ticket,
  gem: Gem,
  shell: Shell,
  coins: Coins,
  store: Store,
  heart: HeartHandshake,
  recycle: Recycle,
  compass: Compass,
  handshake: Handshake,
  plane: Plane,
  package: PackageOpen,
};

export type AnyIcon =
  | IconName
  | "compass"
  | "handshake"
  | "plane"
  | "package"
  | "coins"
  | "store"
  | "heart"
  | "recycle";

export function Icon({ name, ...props }: { name: AnyIcon } & LucideProps) {
  const C = map[name];
  return <C aria-hidden="true" {...props} />;
}

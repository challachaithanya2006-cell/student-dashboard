import {
  Atom,
  BookOpen,
  BrainCircuit,
  Database,
  Globe,
  type LucideIcon,
  Network,
  Rocket,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Atom,
  BookOpen,
  BrainCircuit,
  Database,
  Globe,
  Network,
  Rocket,
};

export function getCourseIcon(name: string): LucideIcon {
  return iconMap[name] ?? BookOpen;
}

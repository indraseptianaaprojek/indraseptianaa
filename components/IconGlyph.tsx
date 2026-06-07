import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CircleDot,
  GraduationCap,
  LayoutGrid,
  Menu,
  PanelsTopLeft,
  Sparkles,
  User,
  X,
  Zap
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CircleDot,
  GraduationCap,
  LayoutGrid,
  Menu,
  PanelsTopLeft,
  Sparkles,
  User,
  X,
  Zap
};

type IconGlyphProps = {
  name: string;
  className?: string;
  size?: number;
};

export function IconGlyph({ name, className, size = 20 }: IconGlyphProps) {
  const Icon = icons[name] ?? Sparkles;

  return <Icon aria-hidden="true" className={className} size={size} strokeWidth={1.8} />;
}

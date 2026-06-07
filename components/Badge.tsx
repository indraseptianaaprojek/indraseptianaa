import { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  tone?: "green" | "light" | "dark";
  className?: string;
};

export function Badge({ children, tone = "green", className = "" }: BadgeProps) {
  return <span className={`badge badge-${tone} ${className}`}>{children}</span>;
}

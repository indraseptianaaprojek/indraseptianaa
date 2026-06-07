import Link from "next/link";
import { ReactNode } from "react";
import { IconGlyph } from "@/components/IconGlyph";

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  icon?: string;
};

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
  icon = "ArrowUpRight"
}: ButtonProps) {
  const classes = `button button-${variant} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      <IconGlyph name={icon} size={18} />
    </>
  );

  if (href.startsWith("http") || href.startsWith("#")) {
    return (
      <a className={classes} href={href}>
        {content}
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      {content}
    </Link>
  );
}

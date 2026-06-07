import { ReactNode } from "react";
import { Badge } from "@/components/Badge";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  children?: ReactNode;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  children
}: SectionHeaderProps) {
  return (
    <div className={`section-header section-header-${align}`}>
      {eyebrow ? <Badge>{eyebrow}</Badge> : null}
      <div className="section-header-copy">
        <h2>{title}</h2>
        {description ? <p>{description}</p> : null}
      </div>
      {children ? <div className="section-header-extra">{children}</div> : null}
    </div>
  );
}

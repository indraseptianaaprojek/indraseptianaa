import Link from "next/link";
import { IconGlyph } from "@/components/IconGlyph";

type PortalCardProps = {
  number: string;
  title: string;
  description: string;
  href: string;
  icon: string;
  featured?: boolean;
};

export function PortalCard({
  number,
  title,
  description,
  href,
  icon,
  featured = false
}: PortalCardProps) {
  return (
    <Link className={`portal-card ${featured ? "portal-card-featured" : ""}`} href={href}>
      <div className="portal-card-top">
        <span>{number}</span>
        <IconGlyph name={icon} />
      </div>
      <div className="portal-card-copy">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <span className="portal-card-action">
        Masuk
        <IconGlyph name="ArrowRight" size={18} />
      </span>
    </Link>
  );
}

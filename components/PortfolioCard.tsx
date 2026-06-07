import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";

type PortfolioCardProps = {
  title: string;
  category: string;
  year: string;
  status: string;
  description: string;
  accent: string;
  href: string;
};

export function PortfolioCard({
  title,
  category,
  year,
  status,
  description,
  accent,
  href
}: PortfolioCardProps) {
  return (
    <article className="portfolio-card reveal">
      <div className={`portfolio-visual ${accent}`} aria-label={`Preview ${title}`}>
        <span />
        <span />
        <span />
      </div>
      <div className="portfolio-content">
        <div className="card-meta">
          <Badge tone="light">{category}</Badge>
          <span>{year}</span>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="card-footer">
          <Badge>{status}</Badge>
          <Button href={href} variant="ghost">
            Lihat Detail
          </Button>
        </div>
      </div>
    </article>
  );
}

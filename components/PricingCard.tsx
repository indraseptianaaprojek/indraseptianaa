import { Button } from "@/components/Button";
import { IconGlyph } from "@/components/IconGlyph";

type PricingCardProps = {
  name: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
  buttonLabel: string;
  buttonHref: string;
};

export function PricingCard({
  name,
  price,
  description,
  features,
  featured = false,
  buttonLabel,
  buttonHref
}: PricingCardProps) {
  return (
    <article className={`pricing-card reveal ${featured ? "pricing-card-featured" : ""}`}>
      {featured ? <span className="pricing-ribbon">Paling cocok</span> : null}
      <div>
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
      <strong className="price">{price}</strong>
      <ul>
        {features.map((feature) => (
          <li key={feature}>
            <IconGlyph name="Check" size={18} />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Button href={buttonHref} variant={featured ? "primary" : "secondary"}>
        {buttonLabel}
      </Button>
    </article>
  );
}

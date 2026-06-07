import { Button } from "@/components/Button";

type CTASectionProps = {
  title: string;
  description?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CTASection({
  title,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref
}: CTASectionProps) {
  return (
    <section className="section">
      <div className="container">
        <div className="cta-panel reveal">
          <div>
            <span className="cta-kicker">Siap lanjut?</span>
            <h2>{title}</h2>
            {description ? <p>{description}</p> : null}
          </div>
          <div className="button-row">
            <Button href={primaryHref}>{primaryLabel}</Button>
            {secondaryLabel && secondaryHref ? (
              <Button href={secondaryHref} variant="secondary">
                {secondaryLabel}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

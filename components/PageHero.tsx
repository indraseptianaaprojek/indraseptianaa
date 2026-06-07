import { ReactNode } from "react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Badge } from "@/components/Badge";

type HeroAction = {
  label: string;
  href: string;
  variant?: "primary" | "secondary" | "ghost";
};

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  actions?: HeroAction[];
  visual?: ReactNode;
};

export function PageHero({ eyebrow, title, description, actions = [], visual }: PageHeroProps) {
  return (
    <section className="page-hero">
      <Container className="page-hero-inner">
        <div className="page-hero-copy reveal">
          {eyebrow ? <Badge>{eyebrow}</Badge> : null}
          <h1>{title}</h1>
          <p>{description}</p>
          {actions.length ? (
            <div className="button-row">
              {actions.map((action) => (
                <Button
                  href={action.href}
                  key={action.label}
                  variant={action.variant ?? "primary"}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          ) : null}
        </div>
        {visual ? <div className="page-hero-visual reveal delay-1">{visual}</div> : null}
      </Container>
    </section>
  );
}

import { Button } from "@/components/Button";

type ServiceCardProps = {
  title: string;
  description: string;
  fit: string;
  output: string;
};

export function ServiceCard({ title, description, fit, output }: ServiceCardProps) {
  return (
    <article className="service-card reveal">
      <span className="service-dot" />
      <h3>{title}</h3>
      <p>{description}</p>
      <dl>
        <div>
          <dt>Cocok untuk</dt>
          <dd>{fit}</dd>
        </div>
        <div>
          <dt>Output</dt>
          <dd>{output}</dd>
        </div>
      </dl>
      <Button href="#contact" variant="ghost">
        Diskusi Jasa
      </Button>
    </article>
  );
}

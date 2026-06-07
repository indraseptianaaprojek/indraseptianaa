import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ProgressBar } from "@/components/ProgressBar";

type ProjectCardProps = {
  name: string;
  status: string;
  progress: number;
  description: string;
  target: string;
  tools: string[];
};

export function ProjectCard({
  name,
  status,
  progress,
  description,
  target,
  tools
}: ProjectCardProps) {
  return (
    <article className="project-card reveal">
      <div className="card-meta">
        <Badge>{status}</Badge>
        <span>Aktif</span>
      </div>
      <h3>{name}</h3>
      <p>{description}</p>
      <ProgressBar value={progress} />
      <div className="project-target">
        <strong>Target</strong>
        <span>{target}</span>
      </div>
      <div className="tag-row">
        {tools.map((tool) => (
          <span key={tool}>{tool}</span>
        ))}
      </div>
      <Button href="#project-preview" variant="ghost">
        Lihat Detail
      </Button>
    </article>
  );
}

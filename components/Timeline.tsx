type TimelineItem =
  | string
  | {
      title: string;
      description?: string;
    };

type TimelineProps = {
  items: TimelineItem[];
  variant?: "line" | "compact";
};

export function Timeline({ items, variant = "line" }: TimelineProps) {
  return (
    <ol className={`timeline timeline-${variant}`}>
      {items.map((item, index) => {
        const title = typeof item === "string" ? item : item.title;
        const description = typeof item === "string" ? undefined : item.description;

        return (
          <li className="timeline-item" key={`${title}-${index}`}>
            <span className="timeline-marker">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <h3>{title}</h3>
              {description ? <p>{description}</p> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

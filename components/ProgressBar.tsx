type ProgressBarProps = {
  value: number;
  label?: string;
};

export function ProgressBar({ value, label = "Progress" }: ProgressBarProps) {
  const normalized = Math.max(0, Math.min(100, value));

  return (
    <div className="progress">
      <div className="progress-meta">
        <span>{label}</span>
        <strong>{normalized}%</strong>
      </div>
      <div className="progress-track" aria-hidden="true">
        <span style={{ width: `${normalized}%` }} />
      </div>
    </div>
  );
}

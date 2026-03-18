import "./summary-card.css";

interface SummaryCardProps {
  title: string;
  value: number;
  tone?: "default" | "success" | "danger";
}

export default function SummaryCard({
  title,
  value,
  tone = "default",
}: SummaryCardProps) {
  const toneClass =
    tone === "success"
      ? "summary-card summary-card--success"
      : tone === "danger"
        ? "summary-card summary-card--danger"
        : "summary-card";

  return (
    <article className={toneClass}>
      <div className="summary-card__content">
        <p className="summary-card__label">{title}</p>
        <h2 className="summary-card__value">{value}</h2>
      </div>
    </article>
  );
}

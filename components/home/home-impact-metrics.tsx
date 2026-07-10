import {
  HOME_LEADERSHIP_METRICS,
  HOME_LEADERSHIP_METRICS_FOOTNOTE,
} from "@/lib/content";

export function HomeImpactMetrics() {
  return (
    <div className="home-impact-metrics">
      {HOME_LEADERSHIP_METRICS.map((metric) => (
        <article
          key={metric.label}
          className="home-impact-metric"
          aria-label={`${metric.value} ${metric.label}. ${metric.detail}`}
        >
          <p className="home-impact-metric-value" aria-hidden="true">
            {metric.value}
          </p>
          <p className="home-impact-metric-label" aria-hidden="true">
            {metric.label}
          </p>
          <p className="sr-only">{metric.detail}</p>
        </article>
      ))}
      <p className="home-impact-metric-footnote">{HOME_LEADERSHIP_METRICS_FOOTNOTE}</p>
    </div>
  );
}

"use client";

interface Metric {
  value: string;
  description: string;
}

interface PerformanceMetricsSectionProps {
  label: string;
  title: string;
  description: string;
  metrics: Metric[];
}

export default function PerformanceMetricsSection({
  label,
  title,
  description,
  metrics,
}: PerformanceMetricsSectionProps) {
  return (
    <section className="performance-section">
      <div className="container">
        <div className="performance-grid">
          {/* Left Column - Text Content */}
          <div className="performance-text-column">
            <span className="performance-label">{label}</span>
            <h2 className="performance-title">{title}</h2>
            <p className="performance-description">{description}</p>
          </div>

          {/* Right Column - Metrics Cards Grid */}
          <div className="performance-metrics-column">
            <div className="performance-metrics-grid">
              {metrics.map((metric, index) => (
                <div key={index} className="performance-metric-card">
                  <div className="performance-metric-value">{metric.value}</div>
                  <p className="performance-metric-description">{metric.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


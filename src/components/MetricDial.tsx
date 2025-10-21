import { type CSSProperties } from 'react';
import { useAnimatedNumber } from '../hooks/useAnimatedNumber';
import type { ProfileMetric } from '../data/mockData';

type MetricDialProps = {
  metric: ProfileMetric;
};

const MetricDial = ({ metric }: MetricDialProps) => {
  const animated = useAnimatedNumber(Math.abs(metric.delta));
  const value = Math.min(animated, 100);
  const toneClass = [
    'metric-dial__value',
    metric.tone === 'positive'
      ? 'metric-dial__value--positive'
      : metric.tone === 'negative'
      ? 'metric-dial__value--negative'
      : undefined
  ]
    .filter(Boolean)
    .join(' ');

  const progressStyle: CSSProperties = {
    ['--progress' as string]: value,
    ['--metric-color' as string]:
      metric.tone === 'positive'
        ? '#22c55e'
        : metric.tone === 'negative'
        ? '#ef4444'
        : 'var(--accent-strong)'
  };

  return (
    <div className="metric-dial" style={progressStyle}>
      <div className="metric-dial__ring">
        <div className="metric-dial__fill" />
        <div className="metric-dial__center">
          <span className={toneClass}>
            {metric.delta > 0 ? '+' : ''}
            {metric.delta.toFixed(1)}%
          </span>
          <small>{metric.label}</small>
        </div>
      </div>
    </div>
  );
};

export default MetricDial;

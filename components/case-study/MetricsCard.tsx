interface Metric {
  value: string;
  label: string;
}

interface MetricsCardProps {
  metrics: Metric[];
}

export default function MetricsCard({ metrics }: MetricsCardProps) {
  return (
    <div className="grid md:grid-cols-3 gap-6 p-8 bg-navy-950 rounded-2xl my-12">
      {metrics.map((metric, index) => (
        <div key={index} className="text-center">
          <div className="text-4xl md:text-5xl font-bold text-teal-400 mb-2">
            {metric.value}
          </div>
          <div className="text-sm text-gray-400 uppercase tracking-wider">
            {metric.label}
          </div>
        </div>
      ))}
    </div>
  );
}

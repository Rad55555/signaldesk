type TrendDirection = "up" | "down" | "neutral";

interface MetricCardProps {
  title: string;
  value: string;
  trend: string;
  trendDirection: TrendDirection;
}

const trendColorClasses: Record<TrendDirection, string> = {
  up: "text-emerald-700",
  down: "text-red-700",
  neutral: "text-slate-500",
};

export default function MetricCard({
  title,
  value,
  trend,
  trendDirection,
}: MetricCardProps) {
  return (
    <article className="min-w-0 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <h3 className="truncate text-xs font-medium text-slate-500 sm:text-sm">
        {title}
      </h3>
      <p className="mt-2 text-2xl font-semibold leading-tight text-slate-950 sm:text-3xl">
        {value}
      </p>
      <p
        className={`mt-2 text-xs font-medium sm:text-sm ${trendColorClasses[trendDirection]}`}
      >
        {trend}
      </p>
    </article>
  );
}
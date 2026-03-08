import { MaterialIcon } from "@/components/material-icon";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: string;
  trend?: "up" | "down" | "neutral";
  trendLabel?: string;
  progressValue?: number;
}

export function StatCard({
  label,
  value,
  icon,
  trend,
  trendLabel,
  progressValue,
}: StatCardProps) {
  return (
    <div className="bg-white dark:bg-slate-900/50 p-6 rounded-2xl border border-primary/10 shadow-sm flex flex-col gap-1">
      <div className="flex justify-between items-start">
        <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold uppercase tracking-wider">
          {label}
        </p>
        <MaterialIcon icon={icon} className="text-primary" />
      </div>

      <p className="text-4xl font-black">{value}</p>

      {trend && trendLabel && (
        <div
          className={`mt-2 text-xs flex items-center gap-1 ${
            trend === "up" ? "text-green-500" : "text-slate-400"
          }`}
        >
          {trend === "up" && (
            <MaterialIcon icon="trending_up" className="text-xs" />
          )}
          <span>{trendLabel}</span>
        </div>
      )}

      {progressValue !== undefined && (
        <div className="mt-2 w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-primary h-full rounded-full"
            style={{ width: `${Math.min(progressValue, 100)}%` }}
          />
        </div>
      )}
    </div>
  );
}

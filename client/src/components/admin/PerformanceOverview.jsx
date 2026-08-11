import {
  BarChart3,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";

const PerformanceOverview = ({
  stats,
  loading
}) => {
  const average =
    stats?.performance
      ?.averagePercentage ?? 0;

  const completed =
    stats?.attempts
      ?.completed ?? 0;

  const flagged =
    stats?.attempts
      ?.flagged ?? 0;

  const total =
    stats?.attempts
      ?.total ?? 0;

  const completionRate =
    total > 0
      ? Math.round(
          (completed / total) * 100
        )
      : 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
          <BarChart3 className="h-5 w-5" />
        </div>

        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Performance Overview
          </h2>

          <p className="text-xs text-slate-500">
            Assessment performance at a glance
          </p>
        </div>
      </div>

      <div className="mt-7">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm text-slate-500">
              Average score
            </p>

            {loading ? (
              <div className="mt-2 h-9 w-24 animate-pulse rounded bg-slate-100" />
            ) : (
              <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                {average}%
              </p>
            )}
          </div>

          <span className="text-xs font-medium text-slate-400">
            All completed attempts
          </span>
        </div>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-slate-900 transition-all duration-500"
            style={{
              width: `${Math.min(
                Math.max(average, 0),
                100
              )}%`
            }}
          />
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3">
        <div className="rounded-lg border border-slate-200 p-4">
          <div className="flex items-center gap-2 text-emerald-600">
            <CheckCircle2 className="h-4 w-4" />

            <span className="text-xs font-medium">
              Completion
            </span>
          </div>

          <p className="mt-2 text-xl font-bold text-slate-900">
            {completionRate}%
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 p-4">
          <div className="flex items-center gap-2 text-amber-600">
            <AlertTriangle className="h-4 w-4" />

            <span className="text-xs font-medium">
              Flagged
            </span>
          </div>

          <p className="mt-2 text-xl font-bold text-slate-900">
            {flagged}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PerformanceOverview;
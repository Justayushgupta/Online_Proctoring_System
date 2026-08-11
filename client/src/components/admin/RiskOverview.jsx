import {
  ShieldCheck,
  ShieldAlert
} from "lucide-react";

const RiskOverview = ({
  stats,
  loading
}) => {
  const totalAttempts =
    stats?.attempts?.total ?? 0;

  const flagged =
    stats?.attempts?.flagged ?? 0;

  const totalViolations =
    stats?.violations?.total ?? 0;

  const safeAttempts = Math.max(
    totalAttempts - flagged,
    0
  );

  const safePercentage =
    totalAttempts > 0
      ? Math.round(
          (safeAttempts /
            totalAttempts) *
            100
        )
      : 0;

  const flaggedPercentage =
    totalAttempts > 0
      ? Math.round(
          (flagged /
            totalAttempts) *
            100
        )
      : 0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
            <ShieldCheck className="h-5 w-5" />
          </div>

          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Proctoring Overview
            </h2>

            <p className="text-xs text-slate-500">
              Current assessment integrity
            </p>
          </div>
        </div>

        <ShieldAlert className="h-5 w-5 text-slate-400" />
      </div>

      <div className="mt-7">
        {loading ? (
          <div className="h-4 animate-pulse rounded bg-slate-100" />
        ) : (
          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-slate-900 transition-all duration-500"
              style={{
                width: `${safePercentage}%`
              }}
            />
          </div>
        )}

        <div className="mt-4 flex items-center justify-between text-xs">
          <span className="font-medium text-slate-600">
            Normal attempts
          </span>

          <span className="font-semibold text-slate-900">
            {safePercentage}%
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="font-medium text-slate-600">
            Flagged attempts
          </span>

          <span className="font-semibold text-slate-900">
            {flaggedPercentage}%
          </span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-xs text-slate-500">
            Flagged attempts
          </p>

          <p className="mt-1 text-xl font-bold text-slate-900">
            {flagged}
          </p>
        </div>

        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-xs text-slate-500">
            Violations
          </p>

          <p className="mt-1 text-xl font-bold text-slate-900">
            {totalViolations}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RiskOverview;
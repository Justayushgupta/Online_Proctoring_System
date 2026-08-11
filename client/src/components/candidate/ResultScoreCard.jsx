import {
  Award,
  CheckCircle2,
  XCircle,
  TrendingUp
} from "lucide-react";

const ResultScoreCard = ({
  score,
  totalMarks,
  percentage,
  passed
}) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <Award className="h-7 w-7" />
            </div>

            <div>
              <p className="text-sm font-medium text-slate-500">
                Final Score
              </p>

              <h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
                {score}
                <span className="text-lg font-medium text-slate-400">
                  /{totalMarks}
                </span>
              </h2>
            </div>
          </div>

          <div
            className={`
              inline-flex
              w-fit
              items-center
              gap-2
              rounded-full
              px-4
              py-2
              text-sm
              font-semibold
              ${
                passed
                  ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20"
                  : "bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/20"
              }
            `}
          >
            {passed ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}

            {passed
              ? "Passed"
              : "Not Passed"}
          </div>
        </div>
      </div>

      <div className="grid divide-y divide-slate-100 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="p-6">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-5 w-5 text-slate-500" />

            <div>
              <p className="text-xs text-slate-500">
                Percentage
              </p>

              <p className="mt-1 text-xl font-bold text-slate-900">
                {percentage}%
              </p>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3">
            <Award className="h-5 w-5 text-slate-500" />

            <div>
              <p className="text-xs text-slate-500">
                Performance
              </p>

              <p className="mt-1 text-xl font-bold text-slate-900">
                {percentage >= 80
                  ? "Excellent"
                  : percentage >= 60
                  ? "Good"
                  : percentage >= 40
                  ? "Average"
                  : "Needs Improvement"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultScoreCard;
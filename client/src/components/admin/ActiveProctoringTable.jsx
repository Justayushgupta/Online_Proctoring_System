import {
  Eye,
  RefreshCw
} from "lucide-react";

import ProctoringStatusBadge from "./ProctoringStatusBadge.jsx";

const ActiveProctoringTable = ({
  attempts = [],
  loading,
  onView,
  onRefresh
}) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Active Proctoring Sessions
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Monitor candidates currently taking assessments.
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            className={`
              h-4 w-4
              ${
                loading
                  ? "animate-spin"
                  : ""
              }
            `}
          />

          Refresh
        </button>
      </div>

      {attempts.length === 0 ? (
        <div className="p-10 text-center">
          <p className="text-sm font-medium text-slate-700">
            No active proctoring sessions
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Active candidate sessions will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70">
                <Th>
                  Candidate
                </Th>

                <Th>
                  Exam
                </Th>

                <Th>
                  Status
                </Th>

                <Th>
                  Violations
                </Th>

                <Th>
                  Started
                </Th>

                <Th align="right">
                  Action
                </Th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {attempts.map(
                (attempt) => {
                  const candidate =
                    attempt.candidate ||
                    attempt.user ||
                    attempt.candidateId;

                  const exam =
                    attempt.exam ||
                    attempt.examId;

                  const violationCount =
                    attempt.violationCount ??
                    attempt.violationsCount ??
                    attempt.violations?.length ??
                    0;

                  return (
                    <tr
                      key={
                        attempt._id
                      }
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4">
                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {candidate?.name ||
                              candidate?.fullName ||
                              candidate?.email ||
                              "Candidate"}
                          </p>

                          {candidate?.email && (
                            <p className="mt-0.5 text-xs text-slate-400">
                              {
                                candidate.email
                              }
                            </p>
                          )}
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <p className="max-w-[220px] truncate text-sm text-slate-700">
                          {exam?.title ||
                            "Assessment"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <ProctoringStatusBadge
                          status={
                            attempt.proctoringStatus ||
                            attempt.status ||
                            "ACTIVE"
                          }
                        />
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`
                            text-sm
                            font-semibold
                            ${
                              violationCount >
                              0
                                ? "text-amber-600"
                                : "text-emerald-600"
                            }
                          `}
                        >
                          {
                            violationCount
                          }
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                        {formatDate(
                          attempt.startedAt
                        )}
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            onView(
                              attempt._id
                            )
                          }
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                        >
                          <Eye className="h-3.5 w-3.5" />

                          Monitor
                        </button>
                      </td>
                    </tr>
                  );
                }
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const Th = ({
  children,
  align
}) => {
  return (
    <th
      className={`
        px-5
        py-3
        text-left
        text-[11px]
        font-semibold
        uppercase
        tracking-wide
        text-slate-400
        ${
          align === "right"
            ? "text-right"
            : ""
        }
      `}
    >
      {children}
    </th>
  );
};

const formatDate = (
  value
) => {
  if (!value) {
    return "—";
  }

  return new Date(
    value
  ).toLocaleString();
};

export default ActiveProctoringTable;
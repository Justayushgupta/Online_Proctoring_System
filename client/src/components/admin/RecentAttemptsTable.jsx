import {
  ArrowRight,
  ClipboardList
} from "lucide-react";

import {
  Link
} from "react-router-dom";

import EmptyState from "../common/EmptyState.jsx";

import RiskBadge from "./RiskBadge.jsx";
import StatusBadge from "./StatusBadge.jsx";

import {
  formatDateTime
} from "../../utils/helpers.js";

const RecentAttemptsTable = ({
  attempts = [],
  loading = false
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Recent Attempts
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Latest candidate assessment activity
          </p>
        </div>

        <Link
          to="/admin/attempts"
          className="hidden items-center gap-1 text-sm font-medium text-slate-700 hover:text-slate-950 sm:flex"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {loading ? (
        <div className="space-y-3 p-5">
          {[1, 2, 3, 4].map(
            (item) => (
              <div
                key={item}
                className="h-14 animate-pulse rounded-lg bg-slate-100"
              />
            )
          )}
        </div>
      ) : attempts.length === 0 ? (
        <div className="p-5">
          <EmptyState
            title="No attempts yet"
            description="Candidate attempts will appear here once assessments begin."
            action={
              <ClipboardList className="h-8 w-8 text-slate-300" />
            }
          />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/70">
                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Candidate
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Exam
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Score
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Status
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Risk
                </th>

                <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Date
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {attempts.map(
                (attempt) => (
                  <tr
                    key={attempt._id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {attempt
                            .candidateId
                            ?.name ||
                            "Unknown"}
                        </p>

                        <p className="mt-0.5 text-xs text-slate-500">
                          {attempt
                            .candidateId
                            ?.email ||
                            "—"}
                        </p>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="max-w-48 truncate text-sm text-slate-700">
                        {attempt
                          .examId
                          ?.title ||
                          "Unknown exam"}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {attempt.score ?? 0}
                          /
                          {attempt
                            .examId
                            ?.totalMarks ??
                            0}
                        </p>

                        <p className="text-xs text-slate-500">
                          {attempt.percentage ??
                            0}
                          %
                        </p>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge
                        status={
                          attempt.status
                        }
                      />
                    </td>

                    <td className="px-5 py-4">
                      <RiskBadge
                        risk={
                          attempt.proctoringRisk
                        }
                      />
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-500">
                      {formatDateTime(
                        attempt.createdAt
                      )}
                    </td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      )}

      {attempts.length > 0 && (
        <div className="border-t border-slate-200 p-4 sm:hidden">
          <Link
            to="/admin/attempts"
            className="flex items-center justify-center gap-1 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700"
          >
            View all attempts
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
};

export default RecentAttemptsTable;
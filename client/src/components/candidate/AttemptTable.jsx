import {
  Eye
} from "lucide-react";

import {
  useNavigate
} from "react-router-dom";

import AttemptStatusBadge from "./AttemptStatusBadge.jsx";

import {
  formatDateTime
} from "../../utils/helpers.js";

const AttemptTable = ({
  attempts = []
}) => {
  const navigate =
    useNavigate();

  if (attempts.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-medium text-slate-700">
          No attempts yet
        </p>

        <p className="mt-1 text-xs text-slate-500">
          Your completed assessments will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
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
                Date
              </th>

              <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                Action
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {attempts.map(
              (attempt) => (
                <tr
                  key={attempt._id}
                  className="hover:bg-slate-50"
                >
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-900">
                      {attempt.examId
                        ?.title ||
                        attempt.exam
                          ?.title ||
                        "Assessment"}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    {attempt.score !==
                      undefined &&
                    attempt.score !==
                      null ? (
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {attempt.score}
                          /
                          {attempt.examId
                            ?.totalMarks ??
                            attempt.exam
                              ?.totalMarks ??
                            attempt.totalMarks ??
                            0}
                        </p>

                        <p className="text-xs text-slate-500">
                          {attempt.percentage ??
                            0}
                          %
                        </p>
                      </div>
                    ) : (
                      <span className="text-sm text-slate-400">
                        —
                      </span>
                    )}
                  </td>

                  <td className="px-5 py-4">
                    <AttemptStatusBadge
                      status={
                        attempt.status
                      }
                    />
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-500">
                    {formatDateTime(
                      attempt.createdAt
                    )}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(
                          `/candidate/attempts/${attempt._id}`
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    >
                      <Eye className="h-4 w-4" />
                      View
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttemptTable;
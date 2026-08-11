import {
  Eye
} from "lucide-react";

const ReportTable = ({
  reports = [],
  onView
}) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 p-5">
        <h2 className="text-base font-semibold text-slate-900">
          Assessment Reports
        </h2>

        <p className="mt-1 text-xs text-slate-500">
          Overview of completed assessment attempts.
        </p>
      </div>

      {reports.length === 0 ? (
        <div className="p-10 text-center">
          <p className="text-sm font-medium text-slate-700">
            No reports available
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Completed assessment reports will appear here.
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
                  Score
                </Th>

                <Th>
                  Percentage
                </Th>

                <Th>
                  Result
                </Th>

                <Th>
                  Date
                </Th>

                <Th align="right">
                  Action
                </Th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {reports.map(
                (
                  report,
                  index
                ) => {
                  const candidate =
                    report.candidate ||
                    report.user ||
                    report.candidateId;

                  const exam =
                    report.exam ||
                    report.examId;

                  const score =
                    report.score ??
                    report.marksObtained ??
                    0;

                  const totalMarks =
                    report.totalMarks ??
                    exam?.totalMarks ??
                    0;

                  const percentage =
                    report.percentage ??
                    (totalMarks > 0
                      ? Math.round(
                          (Number(
                            score
                          ) /
                            Number(
                              totalMarks
                            )) *
                            100
                        )
                      : 0);

                  const passed =
                    report.passed ??
                    report.result ===
                      "PASSED";

                  return (
                    <tr
                      key={
                        report._id ||
                        report.attemptId ||
                        index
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
                        <p className="max-w-[200px] truncate text-sm text-slate-700">
                          {exam?.title ||
                            "Assessment"}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-sm font-semibold text-slate-800">
                          {score}/
                          {totalMarks}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-sm font-semibold text-slate-700">
                          {percentage}%
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`
                            inline-flex
                            rounded-full
                            px-2.5
                            py-1
                            text-xs
                            font-semibold
                            ${
                              passed
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-red-50 text-red-700"
                            }
                          `}
                        >
                          {passed
                            ? "Passed"
                            : "Not Passed"}
                        </span>
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                        {formatDate(
                          report.createdAt ||
                            report.submittedAt ||
                            report.completedAt
                        )}
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            onView(
                              report
                            )
                          }
                          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                        >
                          <Eye className="h-3.5 w-3.5" />

                          View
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
}) => (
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

const formatDate = (
  value
) => {
  if (!value) {
    return "—";
  }

  return new Date(
    value
  ).toLocaleDateString();
};

export default ReportTable;
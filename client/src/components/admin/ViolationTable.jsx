import {
  Eye
} from "lucide-react";

import ViolationSeverityBadge from "./ViolationSeverityBadge.jsx";

const ViolationTable = ({
  violations = [],
  onView
}) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 p-5">
        <h2 className="text-base font-semibold text-slate-900">
          Violation Records
        </h2>

        <p className="mt-1 text-xs text-slate-500">
          Review all recorded proctoring events.
        </p>
      </div>

      {violations.length === 0 ? (
        <div className="p-10 text-center">
          <p className="text-sm font-medium text-slate-700">
            No violations found
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Matching violation records will appear here.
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
                  Violation
                </Th>

                <Th>
                  Severity
                </Th>

                <Th>
                  Date & Time
                </Th>

                <Th align="right">
                  Action
                </Th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {violations.map(
                (
                  violation,
                  index
                ) => {
                  const candidate =
                    violation.candidate ||
                    violation.user ||
                    violation.candidateId;

                  const exam =
                    violation.exam ||
                    violation.examId;

                  return (
                    <tr
                      key={
                        violation._id ||
                        violation.id ||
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
                        <p className="text-sm font-medium text-slate-700">
                          {formatViolation(
                            violation.type
                          )}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <ViolationSeverityBadge
                          severity={
                            violation.severity
                          }
                        />
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                        {formatDate(
                          violation.createdAt
                        )}
                      </td>

                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() =>
                            onView(
                              violation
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

const formatViolation = (
  type
) => {
  if (!type) {
    return "Unknown violation";
  }

  return type
    .replaceAll(
      "_",
      " "
    )
    .toLowerCase()
    .replace(
      /^./,
      (char) =>
        char.toUpperCase()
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

export default ViolationTable;
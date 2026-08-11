import {
  AlertTriangle,
  Clock3,
  User,
  X
} from "lucide-react";

import ViolationSeverityBadge from "./ViolationSeverityBadge.jsx";

const ViolationDetailsModal = ({
  violation,
  open,
  onClose
}) => {
  if (
    !open ||
    !violation
  ) {
    return null;
  }

  const candidate =
    violation.candidate ||
    violation.user ||
    violation.candidateId;

  const exam =
    violation.exam ||
    violation.examId;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 p-5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
              <AlertTriangle className="h-5 w-5" />
            </div>

            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Violation Details
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                Proctoring event information
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <Detail
            icon={AlertTriangle}
            label="Violation"
            value={formatViolation(
              violation.type
            )}
          />

          <Detail
            icon={AlertTriangle}
            label="Severity"
            value={
              <ViolationSeverityBadge
                severity={
                  violation.severity
                }
              />
            }
          />

          <Detail
            icon={User}
            label="Candidate"
            value={
              candidate?.name ||
              candidate?.fullName ||
              candidate?.email ||
              "—"
            }
          />

          <Detail
            icon={Clock3}
            label="Exam"
            value={
              exam?.title ||
              "—"
            }
          />

          <Detail
            icon={Clock3}
            label="Recorded At"
            value={formatDate(
              violation.createdAt
            )}
          />

          {violation.metadata &&
            Object.keys(
              violation.metadata
            ).length > 0 && (
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Metadata
                </p>

                <pre className="mt-3 overflow-x-auto text-xs leading-5 text-slate-600">
                  {JSON.stringify(
                    violation.metadata,
                    null,
                    2
                  )}
                </pre>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

const Detail = ({
  icon: Icon,
  label,
  value
}) => (
  <div className="flex items-start gap-3 rounded-lg bg-slate-50 p-4">
    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />

    <div className="min-w-0">
      <p className="text-xs font-medium text-slate-500">
        {label}
      </p>

      <div className="mt-1 text-sm font-semibold text-slate-800">
        {value}
      </div>
    </div>
  </div>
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

export default ViolationDetailsModal;
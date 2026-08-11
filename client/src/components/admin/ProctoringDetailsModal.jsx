import {
  AlertTriangle,
  Camera,
  Clock3,
  Mic,
  ShieldCheck,
  X
} from "lucide-react";

import ProctoringStatusBadge from "./ProctoringStatusBadge.jsx";

const ProctoringDetailsModal = ({
  open,
  details,
  onClose
}) => {
  if (!open) {
    return null;
  }

  const attempt =
    details?.attempt ||
    details;

  const candidate =
    attempt?.candidate ||
    attempt?.user ||
    attempt?.candidateId;

  const exam =
    attempt?.exam ||
    attempt?.examId;

  const violations =
    details?.violations ||
    attempt?.violations ||
    [];

  const cameraActive =
    attempt?.cameraActive ??
    attempt?.cameraStatus ===
      "ACTIVE";

  const microphoneActive =
    attempt?.microphoneActive ??
    attempt?.microphoneStatus ===
      "ACTIVE";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4">
      <div className="max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 p-5">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-slate-700" />

              <h2 className="text-base font-semibold text-slate-900">
                Proctoring Monitor
              </h2>
            </div>

            <p className="mt-1 text-xs text-slate-500">
              Candidate monitoring details
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[calc(90vh-80px)] overflow-y-auto p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Info
              label="Candidate"
              value={
                candidate?.name ||
                candidate?.fullName ||
                candidate?.email ||
                "—"
              }
            />

            <Info
              label="Exam"
              value={
                exam?.title ||
                "—"
              }
            />

            <Info
              label="Started"
              value={formatDate(
                attempt?.startedAt
              )}
            />

            <Info
              label="Status"
              value={
                <ProctoringStatusBadge
                  status={
                    attempt?.proctoringStatus ||
                    attempt?.status ||
                    "ACTIVE"
                  }
                />
              }
            />
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <DeviceStatus
              icon={Camera}
              label="Camera"
              active={
                cameraActive
              }
            />

            <DeviceStatus
              icon={Mic}
              label="Microphone"
              active={
                microphoneActive
              }
            />

            <DeviceStatus
              icon={Clock3}
              label="Heartbeat"
              active={
                Boolean(
                  attempt?.lastHeartbeat
                )
              }
            />
          </div>

          <div className="mt-6 rounded-xl border border-slate-200">
            <div className="flex items-center gap-2 border-b border-slate-200 p-4">
              <AlertTriangle className="h-4 w-4 text-amber-600" />

              <h3 className="text-sm font-semibold text-slate-900">
                Violations
              </h3>

              <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                {violations.length}
              </span>
            </div>

            {violations.length === 0 ? (
              <div className="p-6 text-center">
                <p className="text-sm font-medium text-emerald-700">
                  No violations recorded
                </p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {violations.map(
                  (
                    violation,
                    index
                  ) => (
                    <div
                      key={
                        violation._id ||
                        violation.id ||
                        index
                      }
                      className="flex items-start gap-3 p-4"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                        <AlertTriangle className="h-4 w-4" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-800">
                          {formatViolation(
                            violation.type
                          )}
                        </p>

                        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                          <span>
                            Severity:{" "}
                            {violation.severity ||
                              "LOW"}
                          </span>

                          <span>
                            {formatDate(
                              violation.createdAt
                            )}
                          </span>
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const Info = ({
  label,
  value
}) => {
  return (
    <div className="rounded-lg bg-slate-50 p-4">
      <p className="text-xs font-medium text-slate-500">
        {label}
      </p>

      <div className="mt-1 text-sm font-semibold text-slate-900">
        {value}
      </div>
    </div>
  );
};

const DeviceStatus = ({
  icon: Icon,
  label,
  active
}) => {
  return (
    <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4 text-slate-500" />

        <span className="text-sm font-medium text-slate-700">
          {label}
        </span>
      </div>

      <span
        className={`
          h-2.5
          w-2.5
          rounded-full
          ${
            active
              ? "bg-emerald-500"
              : "bg-red-500"
          }
        `}
      />
    </div>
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

export default ProctoringDetailsModal;
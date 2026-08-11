import {
  Camera,
  Mic,
  Maximize,
  ShieldCheck,
  AlertTriangle
} from "lucide-react";

const ProctoringStatus = ({
  cameraActive,
  microphoneActive,
  fullscreen,
  violationCount
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
          <ShieldCheck className="h-4 w-4" />
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">
            Proctoring Active
          </p>

          <p className="text-xs text-slate-500">
            Assessment is being monitored.
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <StatusItem
          icon={Camera}
          label="Camera"
          active={cameraActive}
        />

        <StatusItem
          icon={Mic}
          label="Microphone"
          active={microphoneActive}
        />

        <StatusItem
          icon={Maximize}
          label="Fullscreen"
          active={fullscreen}
        />

        <StatusItem
          icon={AlertTriangle}
          label="Violations"
          active={violationCount === 0}
          value={violationCount}
          warning={violationCount > 0}
        />
      </div>
    </div>
  );
};

const StatusItem = ({
  icon: Icon,
  label,
  active,
  value,
  warning = false
}) => {
  return (
    <div
      className={`
        flex
        items-center
        justify-between
        rounded-lg
        border
        px-3
        py-2.5
        ${
          warning
            ? "border-amber-200 bg-amber-50"
            : "border-slate-100 bg-slate-50"
        }
      `}
    >
      <div className="flex items-center gap-2">
        <Icon
          className={`
            h-4
            w-4
            ${
              active
                ? "text-emerald-600"
                : warning
                ? "text-amber-600"
                : "text-red-500"
            }
          `}
        />

        <span className="text-xs font-medium text-slate-600">
          {label}
        </span>
      </div>

      {value !== undefined ? (
        <span className="text-xs font-bold text-slate-900">
          {value}
        </span>
      ) : (
        <span
          className={`
            h-2
            w-2
            rounded-full
            ${
              active
                ? "bg-emerald-500"
                : "bg-red-500"
            }
          `}
        />
      )}
    </div>
  );
};

export default ProctoringStatus;
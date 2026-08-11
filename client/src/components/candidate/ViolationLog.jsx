import {
  AlertTriangle,
  ShieldAlert
} from "lucide-react";

const ViolationLog = ({
  violations = []
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 p-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-slate-600" />

          <h3 className="text-sm font-semibold text-slate-900">
            Proctoring Events
          </h3>

          <span className="ml-auto rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
            {violations.length}
          </span>
        </div>
      </div>

      <div className="max-h-64 overflow-y-auto">
        {violations.length === 0 ? (
          <div className="p-5 text-center">
            <p className="text-sm font-medium text-emerald-700">
              No violations detected
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Continue following the assessment instructions.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {violations.map(
              (violation) => (
                <div
                  key={violation.id}
                  className="flex gap-3 p-4"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                    <AlertTriangle className="h-4 w-4" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-slate-800">
                      {formatViolation(
                        violation.type
                      )}
                    </p>

                    <p className="mt-1 text-[11px] text-slate-400">
                      {new Date(
                        violation.createdAt
                      ).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const formatViolation = (
  type
) => {
  const labels = {
    TAB_SWITCH:
      "Tab switch detected",

    WINDOW_BLUR:
      "Window focus changed",

    FULLSCREEN_EXIT:
      "Fullscreen exited",

    FULLSCREEN_REQUEST_FAILED:
      "Fullscreen request failed",

    CAMERA_MIC_PERMISSION_DENIED:
      "Camera or microphone permission denied",

    CAMERA_OR_MIC_NOT_FOUND:
      "Camera or microphone not found",

    MEDIA_DEVICE_ERROR:
      "Media device error"
  };

  return (
    labels[type] ||
    type
      ?.replaceAll("_", " ")
      ?.toLowerCase()
      ?.replace(
        /^./,
        (char) =>
          char.toUpperCase()
      )
  );
};

export default ViolationLog;
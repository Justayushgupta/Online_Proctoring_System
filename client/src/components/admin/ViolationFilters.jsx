import {
  Search,
  RotateCcw
} from "lucide-react";

const ViolationFilters = ({
  search,
  severity,
  type,
  onSearchChange,
  onSeverityChange,
  onTypeChange,
  onReset
}) => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid gap-3 lg:grid-cols-[1fr_180px_220px_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

          <input
            type="text"
            value={search}
            onChange={(event) =>
              onSearchChange(
                event.target.value
              )
            }
            placeholder="Search candidate or exam..."
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:ring-2 focus:ring-slate-900/5"
          />
        </div>

        <select
          value={severity}
          onChange={(event) =>
            onSeverityChange(
              event.target.value
            )
          }
          className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-slate-400"
        >
          <option value="">
            All Severity
          </option>

          <option value="HIGH">
            High
          </option>

          <option value="MEDIUM">
            Medium
          </option>

          <option value="LOW">
            Low
          </option>
        </select>

        <select
          value={type}
          onChange={(event) =>
            onTypeChange(
              event.target.value
            )
          }
          className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-slate-400"
        >
          <option value="">
            All Violation Types
          </option>

          <option value="TAB_SWITCH">
            Tab Switch
          </option>

          <option value="WINDOW_BLUR">
            Window Blur
          </option>

          <option value="FULLSCREEN_EXIT">
            Fullscreen Exit
          </option>

          <option value="CAMERA_MIC_PERMISSION_DENIED">
            Camera / Mic Permission
          </option>

          <option value="CAMERA_OR_MIC_NOT_FOUND">
            Camera / Mic Not Found
          </option>

          <option value="MEDIA_DEVICE_ERROR">
            Media Device Error
          </option>
        </select>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
        >
          <RotateCcw className="h-4 w-4" />

          Reset
        </button>
      </div>
    </div>
  );
};

export default ViolationFilters;
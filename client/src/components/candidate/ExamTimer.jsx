import {
  Clock3
} from "lucide-react";

const ExamTimer = ({
  seconds,
  warning = false
}) => {
  const safeSeconds =
    Math.max(0, seconds || 0);

  const hours = Math.floor(
    safeSeconds / 3600
  );

  const minutes = Math.floor(
    (safeSeconds % 3600) / 60
  );

  const remainingSeconds =
    safeSeconds % 60;

  const format = (value) =>
    String(value).padStart(2, "0");

  return (
    <div
      className={`
        flex
        items-center
        gap-2
        rounded-lg
        border
        px-3
        py-2
        text-sm
        font-semibold
        ${
          warning
            ? "border-red-200 bg-red-50 text-red-700"
            : "border-slate-200 bg-slate-50 text-slate-700"
        }
      `}
    >
      <Clock3 className="h-4 w-4" />

      <span className="tabular-nums">
        {format(hours)}:
        {format(minutes)}:
        {format(remainingSeconds)}
      </span>
    </div>
  );
};

export default ExamTimer;
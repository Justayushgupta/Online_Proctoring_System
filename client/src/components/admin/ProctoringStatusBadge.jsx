import {
  CircleCheck,
  CircleAlert,
  CircleX
} from "lucide-react";

const ProctoringStatusBadge = ({
  status
}) => {
  const normalized =
    String(status || "")
      .toUpperCase();

  const config =
    normalized === "ACTIVE"
      ? {
          label: "Active",
          className:
            "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
          icon: CircleCheck
        }
      : normalized ===
        "WARNING"
      ? {
          label: "Warning",
          className:
            "bg-amber-50 text-amber-700 ring-amber-600/20",
          icon: CircleAlert
        }
      : {
          label:
            status || "Inactive",
          className:
            "bg-slate-100 text-slate-600 ring-slate-500/20",
          icon: CircleX
        };

  const Icon =
    config.icon;

  return (
    <span
      className={`
        inline-flex
        items-center
        gap-1.5
        rounded-full
        px-2.5
        py-1
        text-xs
        font-semibold
        ring-1
        ring-inset
        ${config.className}
      `}
    >
      <Icon className="h-3.5 w-3.5" />

      {config.label}
    </span>
  );
};

export default ProctoringStatusBadge;
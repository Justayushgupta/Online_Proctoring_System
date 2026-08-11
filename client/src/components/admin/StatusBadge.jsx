const StatusBadge = ({
  status
}) => {
  const styles = {
    IN_PROGRESS:
      "bg-blue-50 text-blue-700 ring-blue-600/20",

    SUBMITTED:
      "bg-emerald-50 text-emerald-700 ring-emerald-600/20",

    AUTO_SUBMITTED:
      "bg-amber-50 text-amber-700 ring-amber-600/20",

    ABANDONED:
      "bg-slate-100 text-slate-600 ring-slate-500/20"
  };

  const labels = {
    IN_PROGRESS: "In Progress",
    SUBMITTED: "Submitted",
    AUTO_SUBMITTED: "Auto Submitted",
    ABANDONED: "Abandoned"
  };

  const currentStyle =
    styles[status] ||
    "bg-slate-50 text-slate-600 ring-slate-500/20";

  return (
    <span
      className={`
        inline-flex
        items-center
        rounded-full
        px-2.5
        py-1
        text-xs
        font-medium
        ring-1
        ring-inset
        ${currentStyle}
      `}
    >
      {labels[status] || status}
    </span>
  );
};

export default StatusBadge;
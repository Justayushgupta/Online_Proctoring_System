const ViolationSeverityBadge = ({
  severity
}) => {
  const normalized =
    String(
      severity || "LOW"
    ).toUpperCase();

  const config = {
    HIGH: {
      label: "High",
      className:
        "bg-red-50 text-red-700 ring-red-600/20"
    },

    MEDIUM: {
      label: "Medium",
      className:
        "bg-amber-50 text-amber-700 ring-amber-600/20"
    },

    LOW: {
      label: "Low",
      className:
        "bg-slate-100 text-slate-600 ring-slate-500/20"
    }
  };

  const current =
    config[normalized] ||
    config.LOW;

  return (
    <span
      className={`
        inline-flex
        items-center
        rounded-full
        px-2.5
        py-1
        text-xs
        font-semibold
        ring-1
        ring-inset
        ${current.className}
      `}
    >
      {current.label}
    </span>
  );
};

export default ViolationSeverityBadge;
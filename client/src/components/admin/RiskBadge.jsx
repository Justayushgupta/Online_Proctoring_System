const RiskBadge = ({
  risk
}) => {
  const styles = {
    LOW: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    MEDIUM:
      "bg-amber-50 text-amber-700 ring-amber-600/20",
    HIGH: "bg-red-50 text-red-700 ring-red-600/20"
  };

  const labels = {
    LOW: "Low Risk",
    MEDIUM: "Medium Risk",
    HIGH: "High Risk"
  };

  const currentStyle =
    styles[risk] ||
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
      {labels[risk] || risk || "Unknown"}
    </span>
  );
};

export default RiskBadge;
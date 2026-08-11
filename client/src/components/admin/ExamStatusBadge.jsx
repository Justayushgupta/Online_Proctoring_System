const ExamStatusBadge = ({
  status
}) => {
  const styles = {
    DRAFT:
      "bg-slate-100 text-slate-700 ring-slate-500/20",

    PUBLISHED:
      "bg-emerald-50 text-emerald-700 ring-emerald-600/20",

    CLOSED:
      "bg-red-50 text-red-700 ring-red-600/20"
  };

  const labels = {
    DRAFT: "Draft",
    PUBLISHED: "Published",
    CLOSED: "Closed"
  };

  const style =
    styles[status] ||
    "bg-slate-100 text-slate-600 ring-slate-500/20";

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
        ${style}
      `}
    >
      {labels[status] || status}
    </span>
  );
};

export default ExamStatusBadge;
const ExamProgress = ({
  total,
  answered
}) => {
  const percentage =
    total > 0
      ? Math.round(
          (answered / total) * 100
        )
      : 0;

  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-600">
          Progress
        </span>

        <span className="text-slate-500">
          {answered}/{total} answered
        </span>
      </div>

      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-slate-900 transition-all duration-300"
          style={{
            width: `${percentage}%`
          }}
        />
      </div>
    </div>
  );
};

export default ExamProgress;
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  FileQuestion
} from "lucide-react";

const ResultStats = ({
  totalQuestions,
  answered,
  correct,
  incorrect
}) => {
  const skipped = Math.max(
    0,
    totalQuestions - answered
  );

  const stats = [
    {
      title: "Total Questions",
      value: totalQuestions,
      icon: FileQuestion
    },
    {
      title: "Correct",
      value: correct,
      icon: CheckCircle2
    },
    {
      title: "Incorrect",
      value: incorrect,
      icon: XCircle
    },
    {
      title: "Skipped",
      value: skipped,
      icon: MinusCircle
    }
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(
        ({
          title,
          value,
          icon: Icon
        }) => (
          <div
            key={title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  {title}
                </p>

                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {value}
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default ResultStats;
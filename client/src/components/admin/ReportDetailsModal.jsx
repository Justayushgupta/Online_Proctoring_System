import {
  Award,
  CheckCircle2,
  Clock3,
  User,
  X
} from "lucide-react";

const ReportDetailsModal = ({
  report,
  open,
  onClose
}) => {
  if (
    !open ||
    !report
  ) {
    return null;
  }

  const candidate =
    report.candidate ||
    report.user ||
    report.candidateId;

  const exam =
    report.exam ||
    report.examId;

  const score =
    report.score ??
    report.marksObtained ??
    0;

  const totalMarks =
    report.totalMarks ??
    exam?.totalMarks ??
    0;

  const percentage =
    report.percentage ??
    (totalMarks > 0
      ? Math.round(
          (Number(score) /
            Number(
              totalMarks
            )) *
            100
        )
      : 0);

  const passed =
    report.passed ??
    report.result ===
      "PASSED";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 p-5">
          <div>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-slate-700" />

              <h2 className="text-base font-semibold text-slate-900">
                Assessment Report
              </h2>
            </div>

            <p className="mt-1 text-xs text-slate-500">
              Detailed candidate performance
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[calc(90vh-80px)] overflow-y-auto p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Info
              icon={User}
              label="Candidate"
              value={
                candidate?.name ||
                candidate?.fullName ||
                candidate?.email ||
                "—"
              }
            />

            <Info
              icon={Award}
              label="Exam"
              value={
                exam?.title ||
                "Assessment"
              }
            />

            <Info
              icon={Clock3}
              label="Submitted"
              value={formatDate(
                report.submittedAt ||
                  report.completedAt ||
                  report.createdAt
              )}
            />

            <Info
              icon={CheckCircle2}
              label="Status"
              value={
                passed
                  ? "Passed"
                  : "Not Passed"
              }
            />
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <ScoreBox
              label="Score"
              value={`${score}/${totalMarks}`}
            />

            <ScoreBox
              label="Percentage"
              value={`${percentage}%`}
            />

            <ScoreBox
              label="Passing Marks"
              value={
                report.passingMarks ??
                exam?.passingMarks ??
                "—"
              }
            />
          </div>

          <div className="mt-6 rounded-xl border border-slate-200">
            <div className="border-b border-slate-200 p-4">
              <h3 className="text-sm font-semibold text-slate-900">
                Performance
              </h3>
            </div>

            <div className="grid gap-4 p-4 sm:grid-cols-3">
              <Metric
                label="Total Questions"
                value={
                  report.totalQuestions ??
                  report.questions?.length ??
                  0
                }
              />

              <Metric
                label="Correct Answers"
                value={
                  report.correctAnswers ??
                  0
                }
              />

              <Metric
                label="Incorrect Answers"
                value={
                  report.incorrectAnswers ??
                  0
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Info = ({
  icon: Icon,
  label,
  value
}) => (
  <div className="rounded-lg bg-slate-50 p-4">
    <div className="flex items-center gap-2">
      <Icon className="h-4 w-4 text-slate-500" />

      <p className="text-xs font-medium text-slate-500">
        {label}
      </p>
    </div>

    <p className="mt-2 text-sm font-semibold text-slate-800">
      {value}
    </p>
  </div>
);

const ScoreBox = ({
  label,
  value
}) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
    <p className="text-xs text-slate-500">
      {label}
    </p>

    <p className="mt-2 text-xl font-bold text-slate-900">
      {value}
    </p>
  </div>
);

const Metric = ({
  label,
  value
}) => (
  <div className="rounded-lg bg-slate-50 p-4">
    <p className="text-xs text-slate-500">
      {label}
    </p>

    <p className="mt-1 text-lg font-bold text-slate-900">
      {value}
    </p>
  </div>
);

const formatDate = (
  value
) => {
  if (!value) {
    return "—";
  }

  return new Date(
    value
  ).toLocaleString();
};

export default ReportDetailsModal;
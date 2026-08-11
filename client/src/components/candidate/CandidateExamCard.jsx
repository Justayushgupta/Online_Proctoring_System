import {
  Clock,
  FileQuestion,
  ArrowRight
} from "lucide-react";

import {
  useNavigate
} from "react-router-dom";

import Button from "../common/Button.jsx";

const CandidateExamCard = ({
  exam
}) => {
  const navigate =
    useNavigate();

  const questionCount =
    exam.questionCount ??
    exam.questions?.length ??
    0;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
          <FileQuestion className="h-5 w-5" />
        </div>

        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
          Available
        </span>
      </div>

      <div className="mt-5">
        <h3 className="line-clamp-2 text-base font-semibold text-slate-900">
          {exam.title}
        </h3>

        {exam.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-500">
            {exam.description}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-3 text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" />

          {exam.duration} minutes
        </span>

        <span className="inline-flex items-center gap-1.5">
          <FileQuestion className="h-3.5 w-3.5" />

          {questionCount} questions
        </span>

        <span>
          {exam.totalMarks} marks
        </span>
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4">
        <Button
          className="w-full"
          onClick={() =>
            navigate(
              `/candidate/exams/${exam._id}`
            )
          }
        >
          View Exam
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default CandidateExamCard;
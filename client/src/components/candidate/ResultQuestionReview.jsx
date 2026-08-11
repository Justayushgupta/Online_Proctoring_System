import {
  CheckCircle2,
  XCircle,
  MinusCircle
} from "lucide-react";

const ResultQuestionReview = ({
  questions = []
}) => {
  if (questions.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-medium text-slate-700">
          No question review available
        </p>

        <p className="mt-1 text-xs text-slate-500">
          Question-wise result information is not available for this attempt.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-5 py-4">
        <h2 className="text-base font-semibold text-slate-900">
          Question-wise Review
        </h2>

        <p className="mt-1 text-xs text-slate-500">
          Review your answers and performance.
        </p>
      </div>

      <div className="divide-y divide-slate-100">
        {questions.map(
          (question, index) => {
            const status =
              question.status ||
              (
                question.isCorrect
                  ? "CORRECT"
                  : question.answer
                  ? "INCORRECT"
                  : "SKIPPED"
              );

            const correctAnswer =
              question.correctAnswer ??
              question.correctOption ??
              question.expectedAnswer;

            const selectedAnswer =
              question.selectedAnswer ??
              question.answer ??
              question.userAnswer;

            const isCorrect =
              status ===
                "CORRECT" ||
              question.isCorrect ===
                true;

            const isSkipped =
              status ===
                "SKIPPED" ||
              selectedAnswer ===
                undefined ||
              selectedAnswer ===
                null ||
              selectedAnswer === "";

            return (
              <div
                key={
                  question._id ||
                  question.questionId ||
                  index
                }
                className="p-5"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`
                      flex
                      h-9
                      w-9
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      ${
                        isSkipped
                          ? "bg-slate-100 text-slate-500"
                          : isCorrect
                          ? "bg-emerald-50 text-emerald-600"
                          : "bg-red-50 text-red-600"
                      }
                    `}
                  >
                    {isSkipped ? (
                      <MinusCircle className="h-4 w-4" />
                    ) : isCorrect ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <XCircle className="h-4 w-4" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <p className="text-sm font-semibold leading-6 text-slate-900">
                        Q{index + 1}.{" "}
                        {question.text ||
                          question.question ||
                          "Question"}
                      </p>

                      {question.marks !==
                        undefined && (
                        <span className="shrink-0 text-xs font-medium text-slate-500">
                          {question.marks}{" "}
                          marks
                        </span>
                      )}
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <AnswerBox
                        label="Your Answer"
                        value={
                          selectedAnswer
                        }
                        muted={
                          isSkipped
                        }
                      />

                      <AnswerBox
                        label="Correct Answer"
                        value={
                          correctAnswer
                        }
                        correct
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          }
        )}
      </div>
    </div>
  );
};

const AnswerBox = ({
  label,
  value,
  muted,
  correct
}) => {
  return (
    <div
      className={`
        rounded-lg
        border
        p-3
        ${
          correct
            ? "border-emerald-100 bg-emerald-50/50"
            : "border-slate-100 bg-slate-50"
        }
      `}
    >
      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p
        className={`
          mt-1
          text-sm
          leading-6
          ${
            muted
              ? "italic text-slate-400"
              : "text-slate-700"
          }
        `}
      >
        {value ===
          undefined ||
        value === null ||
        value === ""
          ? "Not answered"
          : value}
      </p>
    </div>
  );
};

export default ResultQuestionReview;
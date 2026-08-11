import {
  Flag
} from "lucide-react";

const ExamQuestion = ({
  question,
  questionNumber,
  totalQuestions,
  answer,
  marked,
  onAnswer,
  onToggleMark
}) => {
  if (!question) {
    return null;
  }

  const options =
    question.options || [];

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
            Question{" "}
            {questionNumber} of{" "}
            {totalQuestions}
          </p>

          <h2 className="mt-2 text-lg font-semibold leading-7 text-slate-900 sm:text-xl">
            {question.text ||
              question.question}
          </h2>
        </div>

        <button
          type="button"
          onClick={onToggleMark}
          className={`
            inline-flex
            shrink-0
            items-center
            justify-center
            gap-2
            rounded-lg
            border
            px-3
            py-2
            text-sm
            font-medium
            transition
            ${
              marked
                ? "border-amber-200 bg-amber-50 text-amber-700"
                : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
            }
          `}
        >
          <Flag className="h-4 w-4" />

          {marked
            ? "Marked"
            : "Mark"}
        </button>
      </div>

      <div className="mt-8 space-y-3">
        {options.map(
          (option, index) => {
            const optionValue =
              typeof option ===
              "string"
                ? option
                : option.value ??
                  option.text ??
                  option.label ??
                  "";

            const selected =
              answer === optionValue;

            return (
              <button
                key={
                  option._id ||
                  index
                }
                type="button"
                onClick={() =>
                  onAnswer(
                    optionValue
                  )
                }
                className={`
                  flex
                  w-full
                  items-center
                  gap-4
                  rounded-xl
                  border
                  p-4
                  text-left
                  transition
                  ${
                    selected
                      ? "border-slate-900 bg-slate-50 ring-2 ring-slate-900/10"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                  }
                `}
              >
                <span
                  className={`
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    text-sm
                    font-semibold
                    ${
                      selected
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-600"
                    }
                  `}
                >
                  {String.fromCharCode(
                    65 + index
                  )}
                </span>

                <span
                  className={`
                    text-sm
                    leading-6
                    ${
                      selected
                        ? "font-medium text-slate-900"
                        : "text-slate-700"
                    }
                  `}
                >
                  {optionValue}
                </span>
              </button>
            );
          }
        )}
      </div>
    </div>
  );
};

export default ExamQuestion;
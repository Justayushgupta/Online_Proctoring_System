const QuestionNavigator = ({
  questions,
  currentIndex,
  answers,
  markedQuestions,
  onSelect
}) => {
  return (
    <div className="grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-5">
      {questions.map(
        (question, index) => {
          const answered =
            answers[question._id] !==
              undefined &&
            answers[question._id] !==
              null &&
            answers[question._id] !==
              "";

          const marked =
            markedQuestions.has(
              question._id
            );

          const current =
            index === currentIndex;

          return (
            <button
              key={question._id}
              type="button"
              onClick={() =>
                onSelect(index)
              }
              className={`
                relative
                flex
                h-10
                items-center
                justify-center
                rounded-lg
                border
                text-sm
                font-semibold
                transition
                ${
                  current
                    ? "border-slate-900 bg-slate-900 text-white"
                    : answered
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }
              `}
            >
              {index + 1}

              {marked && (
                <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-amber-500" />
              )}
            </button>
          );
        }
      )}
    </div>
  );
};

export default QuestionNavigator;
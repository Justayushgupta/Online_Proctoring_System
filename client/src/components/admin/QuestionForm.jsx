import {
  useEffect,
  useState
} from "react";

import {
  X,
  Plus,
  Trash2
} from "lucide-react";

import toast from "react-hot-toast";

import Button from "../common/Button.jsx";

const createOption = (
  index = 0
) => ({
  text: "",
  value: String.fromCharCode(
    65 + index
  ),
  isCorrect: false
});

const QuestionForm = ({
  question = null,
  onSubmit,
  onClose,
  loading = false
}) => {
  const [questionText, setQuestionText] =
    useState("");

  const [type, setType] =
    useState("MCQ");

  const [marks, setMarks] =
    useState(1);

  const [order, setOrder] =
    useState(1);

  const [options, setOptions] =
    useState([
      createOption(0),
      createOption(1),
      createOption(2),
      createOption(3)
    ]);

  const [errors, setErrors] =
    useState({});

  useEffect(() => {
    if (!question) {
      setQuestionText("");
      setType("MCQ");
      setMarks(1);
      setOrder(1);

      setOptions([
        createOption(0),
        createOption(1),
        createOption(2),
        createOption(3)
      ]);

      return;
    }

    setQuestionText(
      question.question ||
        question.text ||
        ""
    );

    setType(
      question.type || "MCQ"
    );

    setMarks(
      question.marks ?? 1
    );

    setOrder(
      question.order ?? 1
    );

    if (
      Array.isArray(question.options) &&
      question.options.length > 0
    ) {
      setOptions(
        question.options.map(
          (option, index) => {
            const value =
              option.value ||
              String.fromCharCode(
                65 + index
              );

            return {
              text:
                option.text ||
                "",
              value,
              isCorrect:
                value ===
                question.correctAnswer
            };
          }
        )
      );
    }
  }, [question]);

  const updateOption = (
    index,
    text
  ) => {
    setOptions((current) =>
      current.map(
        (option, optionIndex) =>
          optionIndex === index
            ? {
                ...option,
                text
              }
            : option
      )
    );

    setErrors((current) => ({
      ...current,
      options: "",
      correct: ""
    }));
  };

  const setCorrectOption = (
    index
  ) => {
    setOptions((current) =>
      current.map(
        (option, optionIndex) => ({
          ...option,
          isCorrect:
            optionIndex === index
        })
      )
    );

    setErrors((current) => ({
      ...current,
      correct: ""
    }));
  };

  const addOption = () => {
    setOptions((current) => [
      ...current,
      createOption(current.length)
    ]);
  };

  const removeOption = (
    index
  ) => {
    setOptions((current) =>
      current
        .filter(
          (_, optionIndex) =>
            optionIndex !== index
        )
        .map((option, optionIndex) => ({
          ...option,
          value: String.fromCharCode(
            65 + optionIndex
          )
        }))
    );
  };

  const validate = () => {
    const nextErrors = {};

    if (!questionText.trim()) {
      nextErrors.question =
        "Question is required";
    }

    if (
      !marks ||
      Number(marks) <= 0
    ) {
      nextErrors.marks =
        "Marks must be greater than 0";
    }

    if (
      !order ||
      Number(order) <= 0
    ) {
      nextErrors.order =
        "Order must be greater than 0";
    }

    const validOptions =
      options.filter(
        (option) =>
          option.text.trim()
      );

    if (validOptions.length < 2) {
      nextErrors.options =
        "At least 2 options are required";
    }

    const correctOption =
      options.find(
        (option) =>
          option.isCorrect &&
          option.text.trim()
      );

    if (!correctOption) {
      nextErrors.correct =
        "Select the correct answer";
    }

    setErrors(nextErrors);

    return (
      Object.keys(nextErrors).length ===
      0
    );
  };

  const handleSubmit = async (
    event
  ) => {
    event.preventDefault();

    if (!validate()) {
      toast.error(
        "Please fix the validation errors"
      );

      return;
    }

    const validOptions =
      options
        .filter(
          (option) =>
            option.text.trim()
        )
        .map((option) => ({
          text: option.text.trim(),
          value: option.value
        }));

    const correctOption =
      options.find(
        (option) =>
          option.isCorrect &&
          option.text.trim()
      );

    const payload = {
      question:
        questionText.trim(),

      type,

      marks: Number(marks),

      options: validOptions,

      correctAnswer:
        correctOption.value,

      order: Number(order)
    };

    try {
      await onSubmit(payload);
    } catch (error) {
      toast.error(
        error?.message ||
          "Unable to save question"
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-xl">

        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              {question
                ? "Edit Question"
                : "Add Question"}
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Configure the question and its answer options.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 p-6"
        >

          {/* QUESTION */}

          <div className="space-y-1.5">
            <label
              htmlFor="question-text"
              className="block text-sm font-medium text-slate-700"
            >
              Question
            </label>

            <textarea
              id="question-text"
              rows={4}
              value={questionText}
              onChange={(event) => {
                setQuestionText(
                  event.target.value
                );

                setErrors(
                  (current) => ({
                    ...current,
                    question: ""
                  })
                );
              }}
              placeholder="Enter your question..."
              className={`
                w-full
                resize-none
                rounded-lg
                border
                bg-white
                px-3.5
                py-2.5
                text-sm
                text-slate-900
                outline-none
                transition
                placeholder:text-slate-400
                focus:border-slate-500
                focus:ring-4
                focus:ring-slate-100
                ${
                  errors.question
                    ? "border-red-400"
                    : "border-slate-300"
                }
              `}
            />

            {errors.question && (
              <p className="text-xs text-red-600">
                {errors.question}
              </p>
            )}
          </div>

          {/* TYPE / MARKS / ORDER */}

          <div className="grid gap-5 sm:grid-cols-3">

            <div className="space-y-1.5">
              <label
                htmlFor="question-type"
                className="block text-sm font-medium text-slate-700"
              >
                Question type
              </label>

              <select
                id="question-type"
                value={type}
                onChange={(event) =>
                  setType(
                    event.target.value
                  )
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-500 focus:ring-4 focus:ring-slate-100"
              >
                <option value="MCQ">
                  Multiple Choice
                </option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="question-marks"
                className="block text-sm font-medium text-slate-700"
              >
                Marks
              </label>

              <input
                id="question-marks"
                type="number"
                min="1"
                value={marks}
                onChange={(event) =>
                  setMarks(
                    event.target.value
                  )
                }
                className={`
                  w-full
                  rounded-lg
                  border
                  bg-white
                  px-3.5
                  py-2.5
                  text-sm
                  text-slate-900
                  outline-none
                  focus:border-slate-500
                  focus:ring-4
                  focus:ring-slate-100
                  ${
                    errors.marks
                      ? "border-red-400"
                      : "border-slate-300"
                  }
                `}
              />

              {errors.marks && (
                <p className="text-xs text-red-600">
                  {errors.marks}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="question-order"
                className="block text-sm font-medium text-slate-700"
              >
                Question order
              </label>

              <input
                id="question-order"
                type="number"
                min="1"
                value={order}
                onChange={(event) =>
                  setOrder(
                    event.target.value
                  )
                }
                className={`
                  w-full
                  rounded-lg
                  border
                  bg-white
                  px-3.5
                  py-2.5
                  text-sm
                  text-slate-900
                  outline-none
                  focus:border-slate-500
                  focus:ring-4
                  focus:ring-slate-100
                  ${
                    errors.order
                      ? "border-red-400"
                      : "border-slate-300"
                  }
                `}
              />

              {errors.order && (
                <p className="text-xs text-red-600">
                  {errors.order}
                </p>
              )}
            </div>

          </div>

          {/* OPTIONS */}

          <div>
            <div className="flex items-center justify-between">

              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Answer Options
                </h3>

                <p className="mt-1 text-xs text-slate-500">
                  Select exactly one correct answer.
                </p>
              </div>

              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={addOption}
              >
                <Plus className="h-4 w-4" />
                Add Option
              </Button>

            </div>

            <div className="mt-4 space-y-3">

              {options.map(
                (option, index) => (
                  <div
                    key={index}
                    className={`
                      flex
                      items-center
                      gap-3
                      rounded-lg
                      border
                      p-3
                      ${
                        option.isCorrect
                          ? "border-emerald-300 bg-emerald-50"
                          : "border-slate-200 bg-white"
                      }
                    `}
                  >

                    <button
                      type="button"
                      onClick={() =>
                        setCorrectOption(
                          index
                        )
                      }
                      className={`
                        flex
                        h-8
                        w-8
                        shrink-0
                        items-center
                        justify-center
                        rounded-full
                        text-xs
                        font-semibold
                        ${
                          option.isCorrect
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-100 text-slate-600"
                        }
                      `}
                    >
                      {option.value}
                    </button>

                    <input
                      type="text"
                      value={
                        option.text
                      }
                      onChange={(
                        event
                      ) =>
                        updateOption(
                          index,
                          event.target
                            .value
                        )
                      }
                      placeholder={`Option ${option.value}`}
                      className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-500 focus:ring-4 focus:ring-slate-100"
                    />

                    {options.length >
                      2 && (
                      <button
                        type="button"
                        onClick={() =>
                          removeOption(
                            index
                          )
                        }
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                        title="Remove option"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}

                  </div>
                )
              )}

            </div>

            {errors.options && (
              <p className="mt-2 text-xs text-red-600">
                {errors.options}
              </p>
            )}

            {errors.correct && (
              <p className="mt-2 text-xs text-red-600">
                {errors.correct}
              </p>
            )}
          </div>

          {/* ACTIONS */}

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">

            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              loading={loading}
            >
              {question
                ? "Save Question"
                : "Add Question"}
            </Button>

          </div>

        </form>
      </div>
    </div>
  );
};

export default QuestionForm;
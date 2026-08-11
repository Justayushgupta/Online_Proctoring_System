import {
  useEffect,
  useState
} from "react";

import {
  ArrowLeft,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2
} from "lucide-react";

import {
  Link,
  useNavigate,
  useParams
} from "react-router-dom";

import toast from "react-hot-toast";

import AdminLayout from "../../components/layout/AdminLayout.jsx";

import Button from "../../components/common/Button.jsx";
import Loader from "../../components/common/Loader.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";

import ExamStatusBadge from "../../components/admin/ExamStatusBadge.jsx";
import QuestionForm from "../../components/admin/QuestionForm.jsx";

import {
  getExamById,
  createQuestion,
  updateQuestion,
  deleteQuestion
} from "../../services/examService.js";

import {
  formatDate,
  formatDuration
} from "../../utils/helpers.js";

const AdminExamDetailsPage = () => {
  const {
    examId,
    questionId
  } = useParams();

  const navigate =
    useNavigate();

  const [exam, setExam] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [
    questionLoading,
    setQuestionLoading
  ] = useState(false);

  const loadExam = async () => {
    try {
      setLoading(true);

      const response =
        await getExamById(examId);

      setExam(
        response.data.exam
      );
    } catch (error) {
      toast.error(
        error?.message ||
          "Unable to load exam"
      );

      navigate(
        "/admin/exams",
        {
          replace: true
        }
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExam();
  }, [examId]);

  const questions =
    exam?.questions || [];

  const editingQuestion =
    questionId
      ? questions.find(
          (question) =>
            question._id ===
            questionId
        )
      : null;

  const questionFormOpen =
    window.location.pathname.endsWith(
      "/questions/new"
    ) ||
    Boolean(questionId);

  const closeQuestionForm = () => {
    navigate(
      `/admin/exams/${examId}`
    );
  };

  const handleQuestionSubmit =
    async (data) => {
      try {
        setQuestionLoading(true);

        if (questionId) {
          const response =
            await updateQuestion(
              examId,
              questionId,
              data
            );

          const updatedQuestion =
            response.data.question;

          setExam((current) => ({
            ...current,
            questions:
              current.questions.map(
                (question) =>
                  question._id ===
                  questionId
                    ? updatedQuestion
                    : question
              )
          }));

          toast.success(
            "Question updated successfully"
          );
        } else {
          const response =
            await createQuestion(
              examId,
              data
            );

          setExam((current) => ({
            ...current,
            questions: [
              ...(current.questions ||
                []),
              response.data.question
            ]
          }));

          toast.success(
            "Question added successfully"
          );
        }

        closeQuestionForm();
      } catch (error) {
        toast.error(
          error?.message ||
            "Unable to save question"
        );
      } finally {
        setQuestionLoading(false);
      }
    };

  const handleDeleteQuestion =
    async (question) => {
      const confirmed =
        window.confirm(
          "Delete this question?"
        );

      if (!confirmed) {
        return;
      }

      try {
        await deleteQuestion(
          examId,
          question._id
        );

        setExam((current) => ({
          ...current,
          questions:
            current.questions.filter(
              (item) =>
                item._id !==
                question._id
            )
        }));

        toast.success(
          "Question deleted successfully"
        );
      } catch (error) {
        toast.error(
          error?.message ||
            "Unable to delete question"
        );
      }
    };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader
            size="lg"
            text="Loading exam..."
          />
        </div>
      </AdminLayout>
    );
  }

  if (!exam) {
    return null;
  }

  return (
    <AdminLayout>
      <div className="mx-auto max-w-[1400px] p-4 sm:p-6 lg:p-8">
        <Link
          to="/admin/exams"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Exams
        </Link>

        <div className="mt-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                  {exam.title}
                </h1>

                <ExamStatusBadge
                  status={exam.status}
                />
              </div>

              {exam.description && (
                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-500">
                  {exam.description}
                </p>
              )}
            </div>

            <Button
              onClick={() =>
                navigate(
                  `/admin/exams/${examId}/questions/new`
                )
              }
            >
              <Plus className="h-4 w-4" />
              Add Question
            </Button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <InfoItem
              label="Duration"
              value={formatDuration(
                exam.duration
              )}
            />

            <InfoItem
              label="Total Marks"
              value={exam.totalMarks}
            />

            <InfoItem
              label="Passing Marks"
              value={exam.passingMarks}
            />

            <InfoItem
              label="Created"
              value={formatDate(
                exam.createdAt
              )}
            />
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Questions
              </h2>

              <p className="mt-1 text-xs text-slate-500">
                {questions.length} question
                {questions.length !== 1
                  ? "s"
                  : ""}{" "}
                in this assessment
              </p>
            </div>
          </div>

          {questions.length === 0 ? (
            <div className="p-5">
              <EmptyState
                title="No questions yet"
                description="Add questions to make this assessment ready for candidates."
                action={
                  <Button
                    onClick={() =>
                      navigate(
                        `/admin/exams/${examId}/questions/new`
                      )
                    }
                  >
                    <Plus className="h-4 w-4" />
                    Add Question
                  </Button>
                }
              />
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {questions.map(
                (
                  question,
                  index
                ) => (
                  <div
                    key={question._id}
                    className="p-5"
                  >
                    <div className="flex items-start justify-between gap-5">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
                            {index + 1}
                          </span>

                          <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
                            {question.type ||
                              "MCQ"}
                          </span>
                        </div>

                        <p className="mt-3 text-sm font-medium leading-6 text-slate-900">
                          {question.text ||
                            question.question}
                        </p>
                      </div>

                      <div className="flex shrink-0 gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            navigate(
                              `/admin/exams/${examId}/questions/${question._id}/edit`
                            )
                          }
                          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                          title="Edit question"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            handleDeleteQuestion(
                              question
                            )
                          }
                          className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                          title="Delete question"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {question.options?.length >
                      0 && (
                      <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {question.options.map(
                          (
                            option,
                            optionIndex
                          ) => {
                            const value =
                              typeof option ===
                              "string"
                                ? option
                                : option.text ||
                                  option.label ||
                                  option.value;

                            const isCorrect =
                              option.isCorrect ===
                              true;

                            return (
                              <div
                                key={
                                  option._id ||
                                  optionIndex
                                }
                                className={`
                                  flex
                                  items-center
                                  gap-3
                                  rounded-lg
                                  border
                                  px-3
                                  py-2.5
                                  text-sm
                                  ${
                                    isCorrect
                                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                                      : "border-slate-200 bg-slate-50 text-slate-600"
                                  }
                                `}
                              >
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold ring-1 ring-slate-200">
                                  {String.fromCharCode(
                                    65 +
                                      optionIndex
                                  )}
                                </span>

                                <span className="min-w-0 flex-1">
                                  {value}
                                </span>

                                {isCorrect && (
                                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                                )}
                              </div>
                            );
                          }
                        )}
                      </div>
                    )}
                  </div>
                )
              )}
            </div>
          )}
        </div>
      </div>

      {questionFormOpen && (
        <QuestionForm
          question={
            editingQuestion
          }
          onSubmit={
            handleQuestionSubmit
          }
          onClose={
            closeQuestionForm
          }
          loading={
            questionLoading
          }
        />
      )}
    </AdminLayout>
  );
};

const InfoItem = ({
  label,
  value
}) => {
  return (
    <div className="rounded-lg bg-slate-50 p-4">
      <p className="text-xs font-medium text-slate-500">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold text-slate-900">
        {value}
      </p>
    </div>
  );
};

export default AdminExamDetailsPage;
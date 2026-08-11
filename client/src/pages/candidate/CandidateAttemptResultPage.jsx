import {
  useEffect,
  useMemo,
  useState
} from "react";

import {
  ArrowLeft,
  Download,
  ShieldCheck
} from "lucide-react";

import {
  useNavigate,
  useParams
} from "react-router-dom";

import toast from "react-hot-toast";

import CandidateLayout from "../../components/layout/CandidateLayout.jsx";

import Button from "../../components/common/Button.jsx";
import Loader from "../../components/common/Loader.jsx";

import ResultScoreCard from "../../components/candidate/ResultScoreCard.jsx";
import ResultStats from "../../components/candidate/ResultStats.jsx";
import ResultQuestionReview from "../../components/candidate/ResultQuestionReview.jsx";

import {
  getMyAttemptById
} from "../../services/candidateService.js";

const CandidateAttemptResultPage = () => {
  const {
    attemptId
  } = useParams();

  const navigate =
    useNavigate();

  const [
    attempt,
    setAttempt
  ] = useState(null);

  const [
    loading,
    setLoading
  ] = useState(true);

  useEffect(() => {
    const loadAttempt =
      async () => {
        try {
          setLoading(true);

          const response =
            await getMyAttemptById(
              attemptId
            );

          setAttempt(
            response.data.attempt
          );
        } catch (error) {
          toast.error(
            error?.message ||
              "Unable to load result"
          );

          navigate(
            "/candidate/attempts",
            {
              replace: true
            }
          );
        } finally {
          setLoading(false);
        }
      };

    loadAttempt();
  }, [
    attemptId,
    navigate
  ]);

  const questions =
    useMemo(() => {
      if (
        Array.isArray(
          attempt?.questionResults
        )
      ) {
        return attempt.questionResults;
      }

      if (
        Array.isArray(
          attempt?.results
        )
      ) {
        return attempt.results;
      }

      if (
        Array.isArray(
          attempt?.questions
        )
      ) {
        return attempt.questions;
      }

      return [];
    }, [attempt]);

  const totalMarks =
    attempt?.totalMarks ??
    attempt?.examId?.totalMarks ??
    attempt?.exam?.totalMarks ??
    0;

  const score =
    attempt?.score ??
    attempt?.marksObtained ??
    0;

  const percentage =
    attempt?.percentage ??
    (totalMarks > 0
      ? Math.round(
          (Number(score) /
            Number(
              totalMarks
            )) *
            100
        )
      : 0);

  const passingMarks =
    attempt?.passingMarks ??
    attempt?.examId?.passingMarks ??
    attempt?.exam?.passingMarks ??
    0;

  const passed =
    attempt?.passed ??
    Number(score) >=
      Number(passingMarks);

  const correct =
    attempt?.correctAnswers ??
    questions.filter(
      (question) =>
        question.isCorrect ===
          true ||
        question.status ===
          "CORRECT"
    ).length;

  const answered =
    attempt?.answeredQuestions ??
    questions.filter(
      (question) => {
        const answer =
          question.selectedAnswer ??
          question.answer ??
          question.userAnswer;

        return (
          answer !== undefined &&
          answer !== null &&
          answer !== ""
        );
      }
    ).length;

  const totalQuestions =
    attempt?.totalQuestions ??
    questions.length;

  const incorrect =
    attempt?.incorrectAnswers ??
    Math.max(
      0,
      answered - correct
    );

  if (loading) {
    return (
      <CandidateLayout>
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader
            size="lg"
            text="Loading result..."
          />
        </div>
      </CandidateLayout>
    );
  }

  if (!attempt) {
    return null;
  }

  const examTitle =
    attempt.examId?.title ||
    attempt.exam?.title ||
    "Assessment Result";

  return (
    <CandidateLayout>
      <div className="mx-auto max-w-[1400px] p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <button
              type="button"
              onClick={() =>
                navigate(
                  "/candidate/attempts"
                )
              }
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Attempts
            </button>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
              {examTitle}
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Assessment Result
            </p>
          </div>

          <Button
            variant="secondary"
            onClick={() =>
              window.print()
            }
          >
            <Download className="h-4 w-4" />
            Print Result
          </Button>
        </div>

        <div className="mt-6">
          <ResultScoreCard
            score={score}
            totalMarks={
              totalMarks
            }
            percentage={
              percentage
            }
            passed={passed}
          />
        </div>

        <div className="mt-6">
          <ResultStats
            totalQuestions={
              totalQuestions
            }
            answered={answered}
            correct={correct}
            incorrect={
              incorrect
            }
          />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_300px]">
          <div>
            <ResultQuestionReview
              questions={
                questions
              }
            />
          </div>

          <aside className="h-fit space-y-5 lg:sticky lg:top-20">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                  <ShieldCheck className="h-5 w-5" />
                </div>

                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Assessment Status
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {attempt.status ||
                      "Completed"}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                <SummaryRow
                  label="Score"
                  value={`${score}/${totalMarks}`}
                />

                <SummaryRow
                  label="Percentage"
                  value={`${percentage}%`}
                />

                <SummaryRow
                  label="Passing Marks"
                  value={passingMarks}
                />

                <SummaryRow
                  label="Result"
                  value={
                    passed
                      ? "Passed"
                      : "Not Passed"
                  }
                />
              </div>
            </div>

            <Button
              className="w-full"
              onClick={() =>
                navigate(
                  "/candidate/dashboard"
                )
              }
            >
              Back to Dashboard
            </Button>
          </aside>
        </div>
      </div>
    </CandidateLayout>
  );
};

const SummaryRow = ({
  label,
  value
}) => {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-slate-500">
        {label}
      </span>

      <span className="font-semibold text-slate-900">
        {value}
      </span>
    </div>
  );
};

export default CandidateAttemptResultPage;
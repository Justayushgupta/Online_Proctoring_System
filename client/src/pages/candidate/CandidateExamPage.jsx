import {
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Send
} from "lucide-react";

import {
  useNavigate,
  useParams
} from "react-router-dom";

import toast from "react-hot-toast";

import CandidateLayout from "../../components/layout/CandidateLayout.jsx";

import Button from "../../components/common/Button.jsx";
import Loader from "../../components/common/Loader.jsx";

import ExamTimer from "../../components/candidate/ExamTimer.jsx";
import ExamQuestion from "../../components/candidate/ExamQuestion.jsx";
import QuestionNavigator from "../../components/candidate/QuestionNavigator.jsx";
import ExamProgress from "../../components/candidate/ExamProgress.jsx";
import ExamSubmitModal from "../../components/candidate/ExamSubmitModal.jsx";
import ProctoringPanel from "../../components/candidate/ProctoringPanel.jsx";

import useProctoring from "../../hooks/useProctoring.js";

import {
  getExamForCandidate,
  startAttempt,
  saveAnswer,
  submitAttempt
} from "../../services/examAttemptService.js";

const CandidateExamPage = () => {
  const {
    examId
  } = useParams();

  const navigate =
    useNavigate();

  const [
    exam,
    setExam
  ] = useState(null);

  const [
    attempt,
    setAttempt
  ] = useState(null);

  const [
    loading,
    setLoading
  ] = useState(true);

  const [
    starting,
    setStarting
  ] = useState(false);

  const [
    submitting,
    setSubmitting
  ] = useState(false);

  const [
    currentIndex,
    setCurrentIndex
  ] = useState(0);

  const [
    answers,
    setAnswers
  ] = useState({});

  const [
    markedQuestions,
    setMarkedQuestions
  ] = useState(
    new Set()
  );

  const [
    secondsLeft,
    setSecondsLeft
  ] = useState(0);

  const [
    submitModalOpen,
    setSubmitModalOpen
  ] = useState(false);

  const answerTimers =
    useRef({});

  const {
    stream,
    cameraActive,
    microphoneActive,
    fullscreen,
    violations,
    proctoringStarted,
    loading:
      proctoringLoading,
    start:
      startProctoring,
    enterFullscreen
  } = useProctoring({
    attemptId:
      attempt?._id,
    enabled:
      Boolean(attempt)
  });

  const loadExam =
    async () => {
      try {
        setLoading(true);

        const response =
          await getExamForCandidate(
            examId
          );

        setExam(
          response.data.exam
        );
      } catch (error) {
        toast.error(
          error?.message ||
            "Unable to load exam"
        );

        navigate(
          "/candidate/exams",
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

  const currentQuestion =
    questions[currentIndex];

  const answeredCount =
    useMemo(() => {
      return questions.filter(
        (question) => {
          const answer =
            answers[
              question._id
            ];

          return (
            answer !== undefined &&
            answer !== null &&
            answer !== ""
          );
        }
      ).length;
    }, [
      questions,
      answers
    ]);

  useEffect(() => {
    if (!attempt) {
      return;
    }

    const interval = setInterval(
      () => {
        setSecondsLeft(
          (current) => {
            if (current <= 1) {
              clearInterval(
                interval
              );

              return 0;
            }

            return current - 1;
          }
        );
      },
      1000
    );

    return () =>
      clearInterval(interval);
  }, [attempt]);

  useEffect(() => {
    if (
      attempt &&
      secondsLeft === 0
    ) {
      handleAutoSubmit();
    }
  }, [
    attempt,
    secondsLeft
  ]);

  useEffect(() => {
    return () => {
      Object.values(
        answerTimers.current
      ).forEach(clearTimeout);
    };
  }, []);

  const handleStart = async () => {
    try {
      setStarting(true);

      const response =
        await startAttempt(
          examId
        );

      const newAttempt =
        response.data.attempt;

      setAttempt(newAttempt);

      const initialAnswers =
        {};

      if (
        Array.isArray(
          newAttempt.answers
        )
      ) {
        newAttempt.answers.forEach(
          (item) => {
            const questionId =
              item.questionId ||
              item.question?._id;

            if (questionId) {
              initialAnswers[
                questionId
              ] =
                item.answer;
            }
          }
        );
      }

      setAnswers(
        initialAnswers
      );

      const remaining =
        newAttempt.remainingSeconds ??
        newAttempt.timeRemaining ??
        exam.duration * 60;

      setSecondsLeft(
        Number(remaining)
      );

      toast.success(
        "Exam started. Proctoring is being initialized."
      );
    } catch (error) {
      toast.error(
        error?.message ||
          "Unable to start exam"
      );
    } finally {
      setStarting(false);
    }
  };

  const handleAnswer = (
    value
  ) => {
    if (
      !currentQuestion ||
      !attempt
    ) {
      return;
    }

    const questionId =
      currentQuestion._id;

    setAnswers(
      (current) => ({
        ...current,
        [questionId]: value
      })
    );

    if (
      answerTimers.current[
        questionId
      ]
    ) {
      clearTimeout(
        answerTimers.current[
          questionId
        ]
      );
    }

    answerTimers.current[
      questionId
    ] = setTimeout(
      async () => {
        try {
          await saveAnswer(
            attempt._id,
            questionId,
            value
          );
        } catch (error) {
          toast.error(
            error?.message ||
              "Unable to save answer"
          );
        }
      },
      300
    );
  };

  const handleToggleMark =
    () => {
      if (!currentQuestion) {
        return;
      }

      const questionId =
        currentQuestion._id;

      setMarkedQuestions(
        (current) => {
          const next =
            new Set(current);

          if (
            next.has(questionId)
          ) {
            next.delete(
              questionId
            );
          } else {
            next.add(
              questionId
            );
          }

          return next;
        }
      );
    };

  const handlePrevious = () => {
    setCurrentIndex(
      (current) =>
        Math.max(
          0,
          current - 1
        )
    );
  };

  const handleNext = () => {
    setCurrentIndex(
      (current) =>
        Math.min(
          questions.length - 1,
          current + 1
        )
    );
  };

  const handleSubmit =
    async () => {
      if (!attempt) {
        return;
      }

      try {
        setSubmitting(true);

        await submitAttempt(
          attempt._id
        );

        toast.success(
          "Exam submitted successfully"
        );

        navigate(
          `/candidate/attempts/${attempt._id}`,
          {
            replace: true
          }
        );
      } catch (error) {
        toast.error(
          error?.message ||
            "Unable to submit exam"
        );
      } finally {
        setSubmitting(false);
      }
    };

  const handleAutoSubmit =
    async () => {
      if (
        !attempt ||
        submitting
      ) {
        return;
      }

      try {
        setSubmitting(true);

        await submitAttempt(
          attempt._id
        );

        toast.success(
          "Time ended. Exam submitted automatically."
        );

        navigate(
          `/candidate/attempts/${attempt._id}`,
          {
            replace: true
          }
        );
      } catch (error) {
        toast.error(
          error?.message ||
            "Unable to submit exam"
        );
      } finally {
        setSubmitting(false);
      }
    };

  if (loading) {
    return (
      <CandidateLayout>
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader
            size="lg"
            text="Loading exam..."
          />
        </div>
      </CandidateLayout>
    );
  }

  if (!exam) {
    return null;
  }

  if (!attempt) {
    return (
      <CandidateLayout>
        <div className="mx-auto max-w-4xl p-4 sm:p-6 lg:p-8">
          <button
            type="button"
            onClick={() =>
              navigate(
                "/candidate/exams"
              )
            }
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Exams
          </button>

          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-white">
                  <ShieldCheck className="h-6 w-6" />
                </div>

                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    {exam.title}
                  </h1>

                  {exam.description && (
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {exam.description}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <h2 className="text-base font-semibold text-slate-900">
                Exam Information
              </h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <Info
                  label="Duration"
                  value={`${exam.duration} minutes`}
                />

                <Info
                  label="Questions"
                  value={
                    questions.length
                  }
                />

                <Info
                  label="Total Marks"
                  value={
                    exam.totalMarks
                  }
                />
              </div>

              <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h3 className="text-sm font-semibold text-slate-900">
                  Instructions
                </h3>

                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                  <li>
                    • Allow camera and microphone access before starting.
                  </li>

                  <li>
                    • Keep your camera and microphone active during the assessment.
                  </li>

                  <li>
                    • Stay in fullscreen mode throughout the assessment.
                  </li>

                  <li>
                    • Do not switch tabs or leave the examination window.
                  </li>

                  <li>
                    • Your answers are saved while you progress through the examination.
                  </li>

                  <li>
                    • Once submitted, the examination cannot be resumed.
                  </li>
                </ul>
              </div>

              <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50 p-4">
                <div className="flex gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />

                  <div>
                    <p className="text-sm font-semibold text-blue-900">
                      Proctored Assessment
                    </p>

                    <p className="mt-1 text-xs leading-5 text-blue-700">
                      Camera, microphone, fullscreen status, and browser activity will be monitored during the examination.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <Button
                  onClick={
                    handleStart
                  }
                  loading={starting}
                  disabled={
                    questions.length ===
                    0
                  }
                  size="lg"
                >
                  Start Exam
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CandidateLayout>
    );
  }

  const isWarning =
    secondsLeft <= 300;

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-[1700px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />

              <p className="truncate text-sm font-semibold text-slate-900">
                {exam.title}
              </p>
            </div>

            <p className="hidden text-xs text-slate-500 sm:block">
              Secure Online Assessment
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`
                hidden
                items-center
                gap-2
                rounded-full
                px-3
                py-1.5
                text-xs
                font-medium
                sm:flex
                ${
                  proctoringStarted
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }
              `}
            >
              <span
                className={`
                  h-2
                  w-2
                  rounded-full
                  ${
                    proctoringStarted
                      ? "bg-emerald-500"
                      : "bg-amber-500"
                  }
                `}
              />

              {proctoringStarted
                ? "Proctoring Active"
                : "Starting Proctoring"}
            </div>

            <ExamTimer
              seconds={
                secondsLeft
              }
              warning={
                isWarning
              }
            />

            <Button
              variant="secondary"
              size="sm"
              onClick={() =>
                setSubmitModalOpen(
                  true
                )
              }
            >
              <Send className="h-4 w-4" />

              <span className="hidden sm:inline">
                Submit
              </span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1700px] p-4 sm:p-6">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_330px]">
          <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
            <ExamQuestion
              question={
                currentQuestion
              }
              questionNumber={
                currentIndex + 1
              }
              totalQuestions={
                questions.length
              }
              answer={
                answers[
                  currentQuestion?._id
                ]
              }
              marked={markedQuestions.has(
                currentQuestion?._id
              )}
              onAnswer={
                handleAnswer
              }
              onToggleMark={
                handleToggleMark
              }
            />

            <div className="mt-10 flex items-center justify-between gap-3 border-t border-slate-200 pt-5">
              <Button
                variant="secondary"
                onClick={
                  handlePrevious
                }
                disabled={
                  currentIndex === 0
                }
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </Button>

              {currentIndex ===
              questions.length - 1 ? (
                <Button
                  onClick={() =>
                    setSubmitModalOpen(
                      true
                    )
                  }
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Finish
                </Button>
              ) : (
                <Button
                  onClick={
                    handleNext
                  }
                >
                  Next
                  <ArrowRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </section>

          <aside className="h-fit space-y-5 xl:sticky xl:top-20">
            <ProctoringPanel
              stream={stream}
              cameraActive={
                cameraActive
              }
              microphoneActive={
                microphoneActive
              }
              fullscreen={
                fullscreen
              }
              violations={
                violations
              }
              onFullscreen={
                enterFullscreen
              }
            />

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <ExamProgress
                total={
                  questions.length
                }
                answered={
                  answeredCount
                }
              />
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-slate-900">
                Questions
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                Select a question to navigate.
              </p>

              <div className="mt-4">
                <QuestionNavigator
                  questions={
                    questions
                  }
                  currentIndex={
                    currentIndex
                  }
                  answers={
                    answers
                  }
                  markedQuestions={
                    markedQuestions
                  }
                  onSelect={
                    setCurrentIndex
                  }
                />
              </div>
            </div>
          </aside>
        </div>
      </main>

      {proctoringLoading && (
        <div className="fixed bottom-4 left-4 z-50 rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-lg">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />

            <span className="text-xs font-medium text-slate-700">
              Initializing proctoring...
            </span>
          </div>
        </div>
      )}

      <ExamSubmitModal
        open={
          submitModalOpen
        }
        onClose={() =>
          setSubmitModalOpen(
            false
          )
        }
        onConfirm={
          handleSubmit
        }
        loading={
          submitting
        }
        answered={
          answeredCount
        }
        total={
          questions.length
        }
      />
    </div>
  );
};

const Info = ({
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

export default CandidateExamPage;
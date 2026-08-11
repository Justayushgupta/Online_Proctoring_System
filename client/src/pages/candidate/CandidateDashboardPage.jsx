import {
  useEffect,
  useMemo,
  useState
} from "react";

import {
  ClipboardList,
  CheckCircle2,
  Clock3,
  Award,
  RefreshCw
} from "lucide-react";

import toast from "react-hot-toast";

import CandidateLayout from "../../components/layout/CandidateLayout.jsx";

import Button from "../../components/common/Button.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";

import CandidateStatCard from "../../components/candidate/CandidateStatCard.jsx";
import CandidateExamCard from "../../components/candidate/CandidateExamCard.jsx";
import AttemptTable from "../../components/candidate/AttemptTable.jsx";

import {
  getAvailableExams,
  getMyAttempts
} from "../../services/candidateService.js";

import {
  useAuth
} from "../../hooks/useAuth.js";

const CandidateDashboardPage = () => {
  const {
    user
  } = useAuth();

  const [
    exams,
    setExams
  ] = useState([]);

  const [
    attempts,
    setAttempts
  ] = useState([]);

  const [
    loading,
    setLoading
  ] = useState(true);

  const loadDashboard =
    async () => {
      try {
        setLoading(true);

        const [
          examsResponse,
          attemptsResponse
        ] = await Promise.all([
          getAvailableExams(),
          getMyAttempts()
        ]);

        setExams(
          examsResponse.data.exams ||
            []
        );

        setAttempts(
          attemptsResponse.data.attempts ||
            []
        );
      } catch (error) {
        toast.error(
          error?.message ||
            "Unable to load dashboard"
        );
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    loadDashboard();
  }, []);

  const completedAttempts =
    useMemo(
      () =>
        attempts.filter(
          (attempt) =>
            attempt.status ===
              "SUBMITTED" ||
            attempt.status ===
              "AUTO_SUBMITTED"
        ),
      [attempts]
    );

  const inProgressAttempts =
    useMemo(
      () =>
        attempts.filter(
          (attempt) =>
            attempt.status ===
            "IN_PROGRESS"
        ),
      [attempts]
    );

  const averageScore =
    completedAttempts.length > 0
      ? Math.round(
          completedAttempts.reduce(
            (sum, attempt) =>
              sum +
              Number(
                attempt.percentage ||
                  0
              ),
            0
          ) /
            completedAttempts.length
        )
      : 0;

  const firstName =
    user?.name?.split(" ")?.[0] ||
    "Candidate";

  return (
    <CandidateLayout>
      <div className="mx-auto max-w-[1500px] p-4 sm:p-6 lg:p-8">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-slate-500">
              Candidate Dashboard
            </p>

            <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Welcome, {firstName}
            </h1>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              View your available assessments, continue active attempts, and review your previous results.
            </p>
          </div>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <CandidateStatCard
            title="Available Exams"
            value={exams.length}
            description="Ready to take"
            icon={ClipboardList}
          />

          <CandidateStatCard
            title="Completed"
            value={
              completedAttempts.length
            }
            description="Submitted attempts"
            icon={CheckCircle2}
          />

          <CandidateStatCard
            title="In Progress"
            value={
              inProgressAttempts.length
            }
            description="Active attempts"
            icon={Clock3}
          />

          <CandidateStatCard
            title="Average Score"
            value={`${averageScore}%`}
            description="Across completed exams"
            icon={Award}
          />
        </section>

        <section className="mt-8">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Available Exams
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Assessments currently available for you.
              </p>
            </div>

            <Button
              variant="secondary"
              size="sm"
              onClick={loadDashboard}
              loading={loading}
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
          </div>

          {loading ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {[1, 2, 3].map(
                (item) => (
                  <div
                    key={item}
                    className="h-72 animate-pulse rounded-xl bg-slate-200"
                  />
                )
              )}
            </div>
          ) : exams.length === 0 ? (
            <EmptyState
              title="No exams available"
              description="There are no assessments available for you right now."
              action={
                <ClipboardList className="h-8 w-8 text-slate-300" />
              }
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {exams.map(
                (exam) => (
                  <CandidateExamCard
                    key={exam._id}
                    exam={exam}
                  />
                )
              )}
            </div>
          )}
        </section>

        <section className="mt-8">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Attempts
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Your latest assessment activity.
            </p>
          </div>

          <AttemptTable
            attempts={attempts.slice(
              0,
              5
            )}
          />
        </section>
      </div>
    </CandidateLayout>
  );
};

export default CandidateDashboardPage;
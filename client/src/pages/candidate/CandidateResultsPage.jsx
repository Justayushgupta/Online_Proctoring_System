import {
  useEffect,
  useMemo,
  useState
} from "react";

import {
  Award,
  TrendingUp
} from "lucide-react";

import toast from "react-hot-toast";

import CandidateLayout from "../../components/layout/CandidateLayout.jsx";

import AttemptTable from "../../components/candidate/AttemptTable.jsx";

import {
  getMyAttempts
} from "../../services/candidateService.js";

const CandidateResultsPage = () => {
  const [
    attempts,
    setAttempts
  ] = useState([]);

  const [
    loading,
    setLoading
  ] = useState(true);

  useEffect(() => {
    const loadResults =
      async () => {
        try {
          const response =
            await getMyAttempts();

          setAttempts(
            response.data.attempts ||
              []
          );
        } catch (error) {
          toast.error(
            error?.message ||
              "Unable to load results"
          );
        } finally {
          setLoading(false);
        }
      };

    loadResults();
  }, []);

  const completed =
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

  const average =
    completed.length > 0
      ? Math.round(
          completed.reduce(
            (sum, attempt) =>
              sum +
              Number(
                attempt.percentage ||
                  0
              ),
            0
          ) /
            completed.length
        )
      : 0;

  const best =
    completed.length > 0
      ? Math.max(
          ...completed.map(
            (attempt) =>
              Number(
                attempt.percentage ||
                  0
              )
          )
        )
      : 0;

  return (
    <CandidateLayout>
      <div className="mx-auto max-w-[1500px] p-4 sm:p-6 lg:p-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            My Results
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Review your assessment performance.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                <TrendingUp className="h-5 w-5" />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Average Score
                </p>

                <p className="mt-1 text-2xl font-bold text-slate-900">
                  {average}%
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                <Award className="h-5 w-5" />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Best Score
                </p>

                <p className="mt-1 text-2xl font-bold text-slate-900">
                  {best}%
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">
            Assessment Results
          </h2>

          {loading ? (
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="space-y-3">
                {[1, 2, 3].map(
                  (item) => (
                    <div
                      key={item}
                      className="h-14 animate-pulse rounded-lg bg-slate-100"
                    />
                  )
                )}
              </div>
            </div>
          ) : (
            <AttemptTable
              attempts={completed}
            />
          )}
        </div>
      </div>
    </CandidateLayout>
  );
};

export default CandidateResultsPage;
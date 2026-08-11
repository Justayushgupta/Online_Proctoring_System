import {
  useEffect,
  useState
} from "react";

import {
  RefreshCw
} from "lucide-react";

import toast from "react-hot-toast";

import CandidateLayout from "../../components/layout/CandidateLayout.jsx";

import Button from "../../components/common/Button.jsx";

import AttemptTable from "../../components/candidate/AttemptTable.jsx";

import {
  getMyAttempts
} from "../../services/candidateService.js";

const CandidateAttemptsPage = () => {
  const [
    attempts,
    setAttempts
  ] = useState([]);

  const [
    loading,
    setLoading
  ] = useState(true);

  const loadAttempts =
    async () => {
      try {
        setLoading(true);

        const response =
          await getMyAttempts();

        setAttempts(
          response.data.attempts ||
            []
        );
      } catch (error) {
        toast.error(
          error?.message ||
            "Unable to load attempts"
        );
      } finally {
        setLoading(false);
      }
    };

  useEffect(() => {
    loadAttempts();
  }, []);

  return (
    <CandidateLayout>
      <div className="mx-auto max-w-[1500px] p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              My Attempts
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Review your assessment attempts.
            </p>
          </div>

          <Button
            variant="secondary"
            onClick={loadAttempts}
            loading={loading}
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>

        <div className="mt-6">
          {loading ? (
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="space-y-3">
                {[1, 2, 3, 4].map(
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
              attempts={attempts}
            />
          )}
        </div>
      </div>
    </CandidateLayout>
  );
};

export default CandidateAttemptsPage;
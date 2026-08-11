import {
  useEffect,
  useState
} from "react";

import {
  ClipboardList,
  RefreshCw
} from "lucide-react";

import toast from "react-hot-toast";

import CandidateLayout from "../../components/layout/CandidateLayout.jsx";

import Button from "../../components/common/Button.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";

import CandidateExamCard from "../../components/candidate/CandidateExamCard.jsx";

import {
  getAvailableExams
} from "../../services/candidateService.js";

const CandidateExamsPage = () => {
  const [
    exams,
    setExams
  ] = useState([]);

  const [
    loading,
    setLoading
  ] = useState(true);

  const loadExams = async () => {
    try {
      setLoading(true);

      const response =
        await getAvailableExams();

      setExams(
        response.data.exams ||
          []
      );
    } catch (error) {
      toast.error(
        error?.message ||
          "Unable to load exams"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExams();
  }, []);

  return (
    <CandidateLayout>
      <div className="mx-auto max-w-[1500px] p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Available Exams
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Assessments currently available for you.
            </p>
          </div>

          <Button
            variant="secondary"
            onClick={loadExams}
            loading={loading}
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>

        <div className="mt-6">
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
              description="There are no published assessments available for you right now."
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
        </div>
      </div>
    </CandidateLayout>
  );
};

export default CandidateExamsPage;
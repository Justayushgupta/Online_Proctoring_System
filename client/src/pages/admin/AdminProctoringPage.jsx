import {
  useCallback,
  useEffect,
  useMemo,
  useState
} from "react";

import toast from "react-hot-toast";

import AdminLayout from "../../components/layout/AdminLayout.jsx";

import Loader from "../../components/common/Loader.jsx";

import ProctoringOverviewCards from "../../components/admin/ProctoringOverviewCards.jsx";

import ActiveProctoringTable from "../../components/admin/ActiveProctoringTable.jsx";

import ProctoringDetailsModal from "../../components/admin/ProctoringDetailsModal.jsx";

import {
  getActiveProctoringAttempts,
  getAttemptProctoringDetails
} from "../../services/adminProctoringService.js";

const AdminProctoringPage = () => {
  const [
    attempts,
    setAttempts
  ] = useState([]);

  const [
    loading,
    setLoading
  ] = useState(true);

  const [
    detailsLoading,
    setDetailsLoading
  ] = useState(false);

  const [
    selectedDetails,
    setSelectedDetails
  ] = useState(null);

  const [
    modalOpen,
    setModalOpen
  ] = useState(false);

  const loadAttempts =
    useCallback(
      async () => {
        try {
          setLoading(true);

          const response =
            await getActiveProctoringAttempts();

          setAttempts(
            response.data
              ?.attempts ||
              response.data ||
              []
          );
        } catch (error) {
          toast.error(
            error?.message ||
              "Unable to load active sessions"
          );
        } finally {
          setLoading(false);
        }
      },
      []
    );

  useEffect(() => {
    loadAttempts();
  }, [loadAttempts]);

  const handleView =
    async (attemptId) => {
      try {
        setDetailsLoading(
          true
        );

        setModalOpen(true);

        const response =
          await getAttemptProctoringDetails(
            attemptId
          );

        setSelectedDetails(
          response.data
        );
      } catch (error) {
        toast.error(
          error?.message ||
            "Unable to load monitoring details"
        );

        setModalOpen(false);
      } finally {
        setDetailsLoading(
          false
        );
      }
    };

  const statistics =
    useMemo(() => {
      const totalViolations =
        attempts.reduce(
          (sum, attempt) =>
            sum +
            Number(
              attempt.violationCount ??
                attempt.violationsCount ??
                attempt.violations
                  ?.length ??
                0
            ),
          0
        );

      const warnings =
        attempts.filter(
          (attempt) =>
            String(
              attempt.proctoringStatus ||
                ""
            ).toUpperCase() ===
            "WARNING"
        ).length;

      return {
        activeSessions:
          attempts.length,

        monitoredCandidates:
          attempts.length,

        totalViolations,

        warnings
      };
    }, [attempts]);

  if (
    loading &&
    attempts.length === 0
  ) {
    return (
      <AdminLayout>
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader
            size="lg"
            text="Loading proctoring sessions..."
          />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Proctoring
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor active candidate assessment sessions.
          </p>
        </div>

        <div className="mt-6">
          <ProctoringOverviewCards
            activeSessions={
              statistics.activeSessions
            }
            monitoredCandidates={
              statistics.monitoredCandidates
            }
            totalViolations={
              statistics.totalViolations
            }
            warnings={
              statistics.warnings
            }
          />
        </div>

        <div className="mt-6">
          <ActiveProctoringTable
            attempts={
              attempts
            }
            loading={
              loading
            }
            onRefresh={
              loadAttempts
            }
            onView={
              handleView
            }
          />
        </div>

        {detailsLoading && (
          <div className="fixed bottom-5 right-5 z-[110] rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-lg">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-blue-500" />

              <span className="text-xs font-medium text-slate-700">
                Loading monitoring details...
              </span>
            </div>
          </div>
        )}

        <ProctoringDetailsModal
          open={modalOpen}
          details={
            selectedDetails
          }
          onClose={() => {
            setModalOpen(false);
            setSelectedDetails(
              null
            );
          }}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminProctoringPage;
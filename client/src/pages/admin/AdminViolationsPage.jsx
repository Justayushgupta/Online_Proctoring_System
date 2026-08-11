import {
  useCallback,
  useEffect,
  useMemo,
  useState
} from "react";

import toast from "react-hot-toast";

import AdminLayout from "../../components/layout/AdminLayout.jsx";

import Loader from "../../components/common/Loader.jsx";

import ViolationOverviewCards from "../../components/admin/ViolationOverviewCards.jsx";

import ViolationFilters from "../../components/admin/ViolationFilters.jsx";

import ViolationTable from "../../components/admin/ViolationTable.jsx";

import ViolationDetailsModal from "../../components/admin/ViolationDetailsModal.jsx";

import {
  getViolations,
  getViolationStatistics
} from "../../services/adminViolationService.js";

const AdminViolationsPage = () => {
  const [
    violations,
    setViolations
  ] = useState([]);

  const [
    statistics,
    setStatistics
  ] = useState({
    total: 0,
    high: 0,
    medium: 0,
    low: 0
  });

  const [
    loading,
    setLoading
  ] = useState(true);

  const [
    search,
    setSearch
  ] = useState("");

  const [
    severity,
    setSeverity
  ] = useState("");

  const [
    type,
    setType
  ] = useState("");

  const [
    selectedViolation,
    setSelectedViolation
  ] = useState(null);

  const [
    modalOpen,
    setModalOpen
  ] = useState(false);

  const loadData =
    useCallback(
      async () => {
        try {
          setLoading(true);

          const [
            violationsResponse,
            statisticsResponse
          ] = await Promise.all([
            getViolations({
              search,
              severity,
              type
            }),
            getViolationStatistics()
          ]);

          setViolations(
            violationsResponse.data
              ?.violations ||
              violationsResponse.violations ||
              violationsResponse.data ||
              []
          );

          const stats =
            statisticsResponse.data
              ?.statistics ||
            statisticsResponse.statistics ||
            statisticsResponse.data ||
            {};

          setStatistics({
            total:
              stats.total ??
              stats.totalViolations ??
              0,

            high:
              stats.high ??
              stats.highSeverity ??
              0,

            medium:
              stats.medium ??
              stats.mediumSeverity ??
              0,

            low:
              stats.low ??
              stats.lowSeverity ??
              0
          });
        } catch (error) {
          toast.error(
            error?.message ||
              "Unable to load violations"
          );
        } finally {
          setLoading(false);
        }
      },
      [
        search,
        severity,
        type
      ]
    );

  useEffect(() => {
    const timer =
      setTimeout(
        loadData,
        300
      );

    return () =>
      clearTimeout(timer);
  }, [loadData]);

  const fallbackStatistics =
    useMemo(() => {
      if (
        statistics.total > 0
      ) {
        return statistics;
      }

      return violations.reduce(
        (result, violation) => {
          const level =
            String(
              violation.severity ||
                "LOW"
            ).toLowerCase();

          result.total += 1;

          if (
            level === "high"
          ) {
            result.high += 1;
          } else if (
            level === "medium"
          ) {
            result.medium += 1;
          } else {
            result.low += 1;
          }

          return result;
        },
        {
          total: 0,
          high: 0,
          medium: 0,
          low: 0
        }
      );
    }, [
      statistics,
      violations
    ]);

  const handleReset =
    () => {
      setSearch("");
      setSeverity("");
      setType("");
    };

  const handleView =
    (violation) => {
      setSelectedViolation(
        violation
      );

      setModalOpen(true);
    };

  if (
    loading &&
    violations.length === 0
  ) {
    return (
      <AdminLayout>
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader
            size="lg"
            text="Loading violations..."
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
            Violations
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Review and analyze proctoring violations.
          </p>
        </div>

        <div className="mt-6">
          <ViolationOverviewCards
            total={
              fallbackStatistics.total
            }
            high={
              fallbackStatistics.high
            }
            medium={
              fallbackStatistics.medium
            }
            low={
              fallbackStatistics.low
            }
          />
        </div>

        <div className="mt-6">
          <ViolationFilters
            search={search}
            severity={severity}
            type={type}
            onSearchChange={
              setSearch
            }
            onSeverityChange={
              setSeverity
            }
            onTypeChange={
              setType
            }
            onReset={
              handleReset
            }
          />
        </div>

        <div className="mt-6">
          <ViolationTable
            violations={
              violations
            }
            onView={
              handleView
            }
          />
        </div>

        <ViolationDetailsModal
          violation={
            selectedViolation
          }
          open={modalOpen}
          onClose={() => {
            setModalOpen(false);
            setSelectedViolation(
              null
            );
          }}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminViolationsPage;
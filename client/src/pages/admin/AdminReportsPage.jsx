import {
  useCallback,
  useEffect,
  useMemo,
  useState
} from "react";

import {
  Download
} from "lucide-react";

import toast from "react-hot-toast";

import AdminLayout from "../../components/layout/AdminLayout.jsx";

import Button from "../../components/common/Button.jsx";
import Loader from "../../components/common/Loader.jsx";

import ReportOverviewCards from "../../components/admin/ReportOverviewCards.jsx";

import ReportTable from "../../components/admin/ReportTable.jsx";

import ReportDetailsModal from "../../components/admin/ReportDetailsModal.jsx";

import {
  getAdminReports
} from "../../services/adminReportService.js";

const AdminReportsPage = () => {
  const [
    reports,
    setReports
  ] = useState([]);

  const [
    loading,
    setLoading
  ] = useState(true);

  const [
    selectedReport,
    setSelectedReport
  ] = useState(null);

  const [
    modalOpen,
    setModalOpen
  ] = useState(false);

  const loadReports =
    useCallback(
      async () => {
        try {
          setLoading(true);

          const response =
            await getAdminReports();

          setReports(
            response.data
              ?.reports ||
              response.reports ||
              response.data ||
              []
          );
        } catch (error) {
          toast.error(
            error?.message ||
              "Unable to load reports"
          );
        } finally {
          setLoading(false);
        }
      },
      []
    );

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const statistics =
    useMemo(() => {
      if (
        reports.length === 0
      ) {
        return {
          totalAttempts: 0,
          averageScore: 0,
          passRate: 0,
          candidates: 0
        };
      }

      let totalPercentage = 0;
      let passed = 0;

      const candidateIds =
        new Set();

      reports.forEach(
        (report) => {
          const exam =
            report.exam ||
            report.examId;

          const score =
            report.score ??
            report.marksObtained ??
            0;

          const totalMarks =
            report.totalMarks ??
            exam?.totalMarks ??
            0;

          const percentage =
            report.percentage ??
            (totalMarks > 0
              ? (Number(score) /
                  Number(
                    totalMarks
                  )) *
                100
              : 0);

          totalPercentage +=
            Number(
              percentage
            );

          const isPassed =
            report.passed ??
            report.result ===
              "PASSED";

          if (isPassed) {
            passed += 1;
          }

          const candidate =
            report.candidate ||
            report.user ||
            report.candidateId;

          if (
            candidate?._id
          ) {
            candidateIds.add(
              candidate._id
            );
          } else if (
            typeof candidate ===
            "string"
          ) {
            candidateIds.add(
              candidate
            );
          }
        }
      );

      return {
        totalAttempts:
          reports.length,

        averageScore:
          Math.round(
            totalPercentage /
              reports.length
          ),

        passRate:
          Math.round(
            (passed /
              reports.length) *
              100
          ),

        candidates:
          candidateIds.size ||
          reports.length
      };
    }, [reports]);

  const handleExport =
    () => {
      if (
        reports.length === 0
      ) {
        toast.error(
          "No reports available to export"
        );

        return;
      }

      const headers = [
        "Candidate",
        "Email",
        "Exam",
        "Score",
        "Total Marks",
        "Percentage",
        "Result",
        "Date"
      ];

      const rows =
        reports.map(
          (report) => {
            const candidate =
              report.candidate ||
              report.user ||
              report.candidateId;

            const exam =
              report.exam ||
              report.examId;

            const score =
              report.score ??
              report.marksObtained ??
              0;

            const totalMarks =
              report.totalMarks ??
              exam?.totalMarks ??
              0;

            const percentage =
              report.percentage ??
              (totalMarks > 0
                ? Math.round(
                    (Number(
                      score
                    ) /
                      Number(
                        totalMarks
                      )) *
                      100
                  )
                : 0);

            const passed =
              report.passed ??
              report.result ===
                "PASSED";

            return [
              candidate?.name ||
                candidate?.fullName ||
                "",
              candidate?.email ||
                "",
              exam?.title ||
                "",
              score,
              totalMarks,
              percentage,
              passed
                ? "Passed"
                : "Not Passed",
              report.createdAt ||
                report.submittedAt ||
                ""
            ];
          }
        );

      const csv = [
        headers,
        ...rows
      ]
        .map((row) =>
          row
            .map((value) =>
              `"${String(
                value ?? ""
              ).replaceAll(
                '"',
                '""'
              )}"`
            )
            .join(",")
        )
        .join("\n");

      const blob =
        new Blob(
          [csv],
          {
            type: "text/csv;charset=utf-8;"
          }
        );

      const url =
        URL.createObjectURL(
          blob
        );

      const link =
        document.createElement(
          "a"
        );

      link.href = url;
      link.download =
        `assessment-reports-${Date.now()}.csv`;

      document.body.appendChild(
        link
      );

      link.click();

      document.body.removeChild(
        link
      );

      URL.revokeObjectURL(
        url
      );

      toast.success(
        "Report exported successfully"
      );
    };

  const handleView =
    (report) => {
      setSelectedReport(
        report
      );

      setModalOpen(true);
    };

  if (
    loading &&
    reports.length === 0
  ) {
    return (
      <AdminLayout>
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader
            size="lg"
            text="Loading reports..."
          />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Reports
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Assessment performance and candidate results.
            </p>
          </div>

          <Button
            variant="secondary"
            onClick={
              handleExport
            }
          >
            <Download className="h-4 w-4" />

            Export CSV
          </Button>
        </div>

        <div className="mt-6">
          <ReportOverviewCards
            totalAttempts={
              statistics.totalAttempts
            }
            averageScore={
              statistics.averageScore
            }
            passRate={
              statistics.passRate
            }
            candidates={
              statistics.candidates
            }
          />
        </div>

        <div className="mt-6">
          <ReportTable
            reports={
              reports
            }
            onView={
              handleView
            }
          />
        </div>

        <ReportDetailsModal
          report={
            selectedReport
          }
          open={modalOpen}
          onClose={() => {
            setModalOpen(false);
            setSelectedReport(
              null
            );
          }}
        />
      </div>
    </AdminLayout>
  );
};

export default AdminReportsPage;
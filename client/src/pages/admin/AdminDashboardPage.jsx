import {
  useEffect,
  useState
} from "react";

import {
  FileText,
  Users,
  ClipboardCheck,
  ShieldAlert
} from "lucide-react";

import toast from "react-hot-toast";

import AdminLayout from "../../components/layout/AdminLayout.jsx";

import StatCard from "../../components/admin/StatCard.jsx";
import RecentAttemptsTable from "../../components/admin/RecentAttemptsTable.jsx";
import PerformanceOverview from "../../components/admin/PerformanceOverview.jsx";
import RiskOverview from "../../components/admin/RiskOverview.jsx";

import {
  getDashboardStats,
  getRecentAttempts
} from "../../services/reportService.js";

const AdminDashboardPage = () => {
  const [stats, setStats] =
    useState(null);

  const [attempts, setAttempts] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const loadDashboard =
    async () => {
      try {
        setLoading(true);

        const [
          statsResponse,
          attemptsResponse
        ] = await Promise.all([
          getDashboardStats(),
          getRecentAttempts(10)
        ]);

        setStats(
          statsResponse.data.stats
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

  const totalExams =
    stats?.exams?.total ?? 0;

  const publishedExams =
    stats?.exams?.published ?? 0;

  const totalCandidates =
    stats?.candidates?.total ?? 0;

  const totalAttempts =
    stats?.attempts?.total ?? 0;

  return (
    <AdminLayout>
      <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">
        <div className="mb-7">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Dashboard
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Overview of your online assessment platform.
            </p>
          </div>
        </div>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Exams"
            value={totalExams}
            description={`${publishedExams} currently published`}
            icon={FileText}
            loading={loading}
          />

          <StatCard
            title="Candidates"
            value={totalCandidates}
            description="Registered candidates"
            icon={Users}
            loading={loading}
          />

          <StatCard
            title="Total Attempts"
            value={totalAttempts}
            description={`${stats?.attempts?.completed ?? 0} completed`}
            icon={ClipboardCheck}
            loading={loading}
          />

          <StatCard
            title="Flagged Attempts"
            value={
              stats?.attempts?.flagged ??
              0
            }
            description={`${stats?.violations?.total ?? 0} total violations`}
            icon={ShieldAlert}
            loading={loading}
          />
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-2">
          <PerformanceOverview
            stats={stats}
            loading={loading}
          />

          <RiskOverview
            stats={stats}
            loading={loading}
          />
        </section>

        <section className="mt-6">
          <RecentAttemptsTable
            attempts={attempts}
            loading={loading}
          />
        </section>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboardPage;
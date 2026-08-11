import {
  Activity,
  AlertTriangle,
  ShieldCheck,
  Users
} from "lucide-react";

const ProctoringOverviewCards = ({
  activeSessions,
  totalViolations,
  warnings,
  monitoredCandidates
}) => {
  const cards = [
    {
      title: "Active Sessions",
      value: activeSessions,
      icon: Activity
    },
    {
      title: "Monitored Candidates",
      value: monitoredCandidates,
      icon: Users
    },
    {
      title: "Total Violations",
      value: totalViolations,
      icon: AlertTriangle
    },
    {
      title: "Warnings",
      value: warnings,
      icon: ShieldCheck
    }
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(
        ({
          title,
          value,
          icon: Icon
        }) => (
          <div
            key={title}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">
                  {title}
                </p>

                <p className="mt-2 text-2xl font-bold text-slate-900">
                  {value}
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                <Icon className="h-5 w-5" />
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
};

export default ProctoringOverviewCards;
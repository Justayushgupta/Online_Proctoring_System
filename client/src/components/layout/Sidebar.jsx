import {
  LayoutDashboard,
  FileText,
  Users,
  ClipboardCheck,
  ShieldAlert,
  BarChart3,
  LogOut,
  X
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigation = [
  {
    label: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard
  },
  {
    label: "Exams",
    path: "/admin/exams",
    icon: FileText
  },
  {
    label: "Candidates",
    path: "/admin/candidates",
    icon: Users
  },
  {
    label: "Attempts",
    path: "/admin/attempts",
    icon: ClipboardCheck
  },
  {
    label: "Violations",
    path: "/admin/violations",
    icon: ShieldAlert
  },
  {
    label: "Reports",
    path: "/admin/reports",
    icon: BarChart3
  }
];

const Sidebar = ({
  mobileOpen = false,
  onClose
}) => {
  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/30 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed
          inset-y-0
          left-0
          z-50
          flex
          w-64
          flex-col
          border-r
          border-slate-200
          bg-white
          transition-transform
          duration-200
          lg:static
          lg:translate-x-0
          ${
            mobileOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }
        `}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
          <div>
            <div className="text-lg font-bold tracking-tight text-slate-900">
              Proctor
              <span className="text-slate-500">
                Secure
              </span>
            </div>

            <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Admin Portal
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {navigation.map(
            ({
              label,
              path,
              icon: Icon
            }) => (
              <NavLink
                key={path}
                to={path}
                onClick={onClose}
                className={({ isActive }) =>
                  `
                  flex
                  items-center
                  gap-3
                  rounded-lg
                  px-3
                  py-2.5
                  text-sm
                  font-medium
                  transition
                  ${
                    isActive
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }
                `
                }
              >
                <Icon className="h-4.5 w-4.5" />

                <span>{label}</span>
              </NavLink>
            )
          )}
        </nav>

        <div className="border-t border-slate-200 p-4">
          <div className="rounded-lg bg-slate-50 px-3 py-3">
            <p className="text-xs font-medium text-slate-500">
              Online Proctoring
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Administration Portal
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
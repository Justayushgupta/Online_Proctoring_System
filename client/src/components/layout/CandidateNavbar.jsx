import {
  Menu,
  LogOut
} from "lucide-react";

import {
  useNavigate
} from "react-router-dom";

import toast from "react-hot-toast";

import {
  useAuth
} from "../../hooks/useAuth.js";

import {
  getInitials
} from "../../utils/helpers.js";

const CandidateNavbar = ({
  onMenuClick
}) => {
  const navigate =
    useNavigate();

  const {
    user,
    logout
  } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();

      toast.success(
        "Logged out successfully"
      );

      navigate("/login", {
        replace: true
      });
    } catch {
      toast.error(
        "Unable to logout"
      );
    }
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div>
          <p className="text-sm font-semibold text-slate-900">
            Candidate Portal
          </p>

          <p className="hidden text-xs text-slate-500 sm:block">
            Manage your assessments
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
          {getInitials(
            user?.name || "Candidate"
          )}
        </div>

        <div className="hidden sm:block">
          <p className="max-w-36 truncate text-sm font-medium text-slate-900">
            {user?.name || "Candidate"}
          </p>

          <p className="text-xs text-slate-500">
            Candidate
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
          title="Logout"
          aria-label="Logout"
        >
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
};

export default CandidateNavbar;
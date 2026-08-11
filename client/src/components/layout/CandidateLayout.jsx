import {
  useState
} from "react";

import CandidateSidebar from "./CandidateSidebar.jsx";
import CandidateNavbar from "./CandidateNavbar.jsx";

const CandidateLayout = ({
  children
}) => {
  const [
    mobileSidebarOpen,
    setMobileSidebarOpen
  ] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <CandidateSidebar
        mobileOpen={
          mobileSidebarOpen
        }
        onClose={() =>
          setMobileSidebarOpen(false)
        }
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <CandidateNavbar
          onMenuClick={() =>
            setMobileSidebarOpen(true)
          }
        />

        <main className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};

export default CandidateLayout;
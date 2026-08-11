import {
  useState
} from "react";

import Sidebar from "./Sidebar.jsx";
import TopNavbar from "./TopNavbar.jsx";

const AdminLayout = ({
  children
}) => {
  const [
    mobileSidebarOpen,
    setMobileSidebarOpen
  ] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar
        mobileOpen={
          mobileSidebarOpen
        }
        onClose={() =>
          setMobileSidebarOpen(false)
        }
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopNavbar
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

export default AdminLayout;
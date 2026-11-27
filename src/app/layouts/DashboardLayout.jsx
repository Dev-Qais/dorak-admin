import { Outlet } from "react-router-dom";

import Sidebar from "../../components/shared/Sidebar";
import Topbar from "../../components/shared/Topbar";

function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-admin">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />

        <main className="flex-1 p-5 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;

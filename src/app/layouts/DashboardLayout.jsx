import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../../components/shared/Sidebar";
import Topbar from "../../components/shared/Topbar";
import ScrollToTop from "../../components/shared/ScrollToTop";

import useNotificationSocket from "../../hooks/notifications/useNotificationSocket";

function DashboardLayout() {
  useNotificationSocket();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  function openSidebar() {
    setIsSidebarOpen(true);
  }

  function closeSidebar() {
    setIsSidebarOpen(false);
  }

  return (
    <div className="flex min-h-dvh w-full min-w-0 bg-page">
      <ScrollToTop />

      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenuClick={openSidebar} />

        <main className="min-w-0 w-full flex-1 p-4 sm:p-5 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;

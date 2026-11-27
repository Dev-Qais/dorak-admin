import { createBrowserRouter, Navigate } from "react-router-dom";

import Login from "../../features/auth/pages/Login";
import GuestRoute from "../../features/auth/components/GuestRoute";
import ProtectedRoute from "../../features/auth/components/ProtectedRoute";

import DashboardLayout from "../layouts/DashboardLayout";

function Dashboard() {
  return <div>Dashboard - قيد التطوير</div>;
}

const router = createBrowserRouter([
  {
    element: <GuestRoute />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          {
            path: "/dashboard",
            element: <Dashboard />,
          },
          {
            path: "/categories",
            element: <div>Categories - قيد التطوير</div>,
          },
          {
            path: "/products",
            element: <div>Products - قيد التطوير</div>,
          },
          {
            path: "/users",
            element: <div>Users - قيد التطوير</div>,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/dashboard" replace />,
  },
]);

export default router;


import { createBrowserRouter, Navigate } from "react-router-dom";

import Login from "../../features/auth/pages/Login";
import GuestRoute from "../../features/auth/components/GuestRoute";
import ProtectedRoute from "../../features/auth/components/ProtectedRoute";

import Dashboard from "../../features/dashboard/pages/Dashboard";
import Categories from "../../features/categories/pages/Categories";
import Products from "../../features/products/pages/ProductsPage";
import Users from "../../features/users/pages/UsersPage";
import Orders from "../../features/orders/pages/OrdersPage";
import OrderDetailsPage from "../../features/orders/pages/OrderDetailsPage";
import EventRequestDetailsPage from "../../features/events/pages/EventRequestDetailsPage";

import DashboardLayout from "../layouts/DashboardLayout";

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
            element: <Categories />,
          },
          {
            path: "/products",
            element: <Products />,
          },
          {
            path: "/users",
            element: <Users />,
          },
          {
            path: "/orders",
            element: <Orders />,
          },
          {
            path: "/orders/:id",
            element: <OrderDetailsPage />,
          },
          {
            path: "/event-requests/:id",
            element: <EventRequestDetailsPage />,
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

import {
  LayoutDashboard,
  Tags,
  Package,
  Users,
  ClipboardList,
} from "lucide-react";

export const adminNavigation = [
  {
    id: "dashboard",
    label: "الإحصائيات",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    id: "categories",
    label: "التصنيفات",
    path: "/categories",
    icon: Tags,
  },
  {
    id: "products",
    label: "المنتجات والباقات",
    path: "/products",
    icon: Package,
  },
  {
    id: "orders",
    label: "حالة الطلبات",
    path: "/orders",
    icon: ClipboardList,
  },
  {
    id: "users",
    label: "المستخدمون",
    path: "/users",
    icon: Users,
  },
];

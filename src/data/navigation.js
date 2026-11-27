import { LayoutDashboard, Tags, Package, Users } from "lucide-react";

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
    id: "users",
    label: "المستخدمون",
    path: "/users",
    icon: Users,
  },
];

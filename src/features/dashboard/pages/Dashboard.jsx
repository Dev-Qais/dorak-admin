import { useState } from "react";
import useDashboardStats from "../../../hooks/useDashboardStats";
import {
  Plus,
  ArrowUpLeft,
  Users,
  Package,
  Repeat2,
  ShoppingBag,
} from "lucide-react";

import { Button, SectionHeading } from "../../../components/ui";
import StatsCard from "../components/StatsCard";
import AddProductModal from "../../products/components/AddProductModal";
import OrdersSection from "../components/OrdersSection";

const statsConfig = [
  {
    id: "new-orders",
    title: "الطلبات الجديدة",
    icon: ArrowUpLeft,
    featured: true,
  },
  {
    id: "users",
    title: "إجمالي المستخدمين",
    icon: Users,
  },
  {
    id: "products",
    title: "المنتجات والباقات",
    icon: Package,
  },
  {
    id: "rented",
    title: "عناصر مستأجرة حالياً",
    icon: Repeat2,
  },
  {
    id: "purchased",
    title: "عناصر مشتراة",
    icon: ShoppingBag,
  },
];

function Dashboard() {
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);

  const {
    data: stats,
    isLoading,
    isError,
    error,
    refetch,
  } = useDashboardStats();

  const dashboardStats = stats
    ? [
        {
          ...statsConfig[0],
          value: stats.newOrders,
          subtitle: `+${stats.newOrdersToday} اليوم`,
        },
        {
          ...statsConfig[1],
          value: stats.totalUsers,
          subtitle: `في ${stats.usersGovernoratesCount} محافظات`,
        },
        {
          ...statsConfig[2],
          value: stats.totalProducts,
          subtitle: `${stats.packagesCount} باقة · ${stats.strategyCount} استراتيجية`,
        },
        {
          ...statsConfig[3],
          value: stats.rentedNow,
          subtitle: "إيجار نشط",
        },
        {
          ...statsConfig[4],
          value: stats.purchasedItems,
          subtitle: "مباشر وبعد التجربة",
        },
      ]
    : [];

  function handleOpenAddProduct() {
    setIsAddProductOpen(true);
  }

  function handleCloseAddProduct() {
    setIsAddProductOpen(false);
  }

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <SectionHeading
            title="الإحصائيات والمتابعة"
            description="نظرة عامة على أداء منصة دورك والطلبات النشطة"
            size="lg"
          />

          <Button className="shrink-0" onClick={handleOpenAddProduct}>
            <Plus size={18} />
            إضافة منتج
          </Button>
        </div>

        {isLoading ? (
          <section
            aria-label="تحميل إحصائيات المنصة"
            className="grid grid-cols-1 min-[360px]:grid-cols-2 xl:grid-cols-5 gap-3 sm:gap-4"
          >
            {statsConfig.map((stat) => (
              <div
                key={stat.id}
                className="min-h-[136px] animate-pulse rounded-2xl bg-surface shadow-card"
              />
            ))}
          </section>
        ) : isError ? (
          <div
            role="alert"
            className="flex flex-col items-center gap-3 rounded-2xl border border-border-neutral bg-surface p-6 text-center"
          >
            <p className="font-semibold text-text-primary">
              تعذر تحميل إحصائيات المنصة
            </p>
            <p className="text-sm text-text-muted">
              {error?.response?.data?.message ||
                error?.message ||
                "حدث خطأ غير متوقع"}
            </p>
            <Button onClick={() => refetch()}>إعادة المحاولة</Button>
          </div>
        ) : (
          <section
            aria-label="إحصائيات المنصة"
            className="grid grid-cols-1 min-[360px]:grid-cols-2 xl:grid-cols-5 gap-3 sm:gap-4"
          >
            {dashboardStats.map((stat, index) => (
              <div
                key={stat.id}
                className={index === 0 ? "col-span-full xl:col-span-1" : ""}
              >
                <StatsCard {...stat} />
              </div>
            ))}
          </section>
        )}

        <OrdersSection />
      </div>

      <AddProductModal
        isOpen={isAddProductOpen}
        onClose={handleCloseAddProduct}
      />
    </>
  );
}

export default Dashboard;

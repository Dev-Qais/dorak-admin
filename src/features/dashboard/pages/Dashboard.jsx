import { useState } from "react";
import { Plus } from "lucide-react";

import { Button, SectionHeading } from "../../../components/ui";
import { dashboardStats } from "../data/dashboardData";
import StatsCard from "../components/StatsCard";
import AddProductModal from "../../products/components/AddProductModal";
import OrdersSection from "../components/orders/OrdersSection";

function Dashboard() {
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);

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

        <section
          aria-label="إحصائيات المنصة"
          className="grid grid-cols-1 min-[360px]:grid-cols-2 xl:grid-cols-5 gap-3 sm:gap-4"
        >
          {dashboardStats.map((stat, index) => (
            <div
              key={stat.id}
              className={`
        ${index === 0 ? "col-span-full xl:col-span-1" : ""}
      `}
            >
              <StatsCard {...stat} />
            </div>
          ))}
        </section>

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

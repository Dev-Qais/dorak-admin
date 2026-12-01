import { useEffect, useState } from "react";
import { Plus } from "lucide-react";

import { Button, Modal, SectionHeading } from "../../../components/ui";

import CategoriesTable from "../components/CategoriesTable";
import CategoryFormModal from "../components/CategoryFormModal";

import useCategories from "../../../hooks/categories/useCategories";
import useDeleteCategory from "../../../hooks/categories/useDeleteCategory";

const PAGE_LIMIT = 5;

function Categories() {
  // رقم الصفحة الحالية
  const [currentPage, setCurrentPage] = useState(1);

  // جلب التصنيفات حسب الصفحة الحالية
  const { data, isLoading, isError, error, refetch } = useCategories({
    page: currentPage,
    limit: PAGE_LIMIT,
  });

  // حذف التصنيف
  const deleteMutation = useDeleteCategory();

  // حالات النوافذ
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  // بيانات التصنيفات القادمة من API
  const categories = data?.items ?? [];
  const totalItems = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 1;

  // معالجة حالة حذف آخر عنصر في الصفحة الأخيرة
  useEffect(() => {
    const lastAvailablePage = Math.max(1, totalPages);

    if (currentPage > lastAvailablePage) {
      setCurrentPage(lastAvailablePage);
    }
  }, [currentPage, totalPages]);

  // فتح نافذة الإضافة
  function openAddModal() {
    setSelectedCategory(null);
    setIsFormModalOpen(true);
  }

  // فتح نافذة التعديل
  function openEditModal(category) {
    setSelectedCategory(category);
    setIsFormModalOpen(true);
  }

  // إغلاق نافذة الإضافة أو التعديل
  function closeFormModal() {
    setIsFormModalOpen(false);
    setSelectedCategory(null);
  }

  // فتح نافذة الحذف
  function openDeleteModal(category) {
    setSelectedCategory(category);
    setDeleteError("");
  }

  // إغلاق نافذة الحذف
  function closeDeleteModal() {
    setSelectedCategory(null);
    setDeleteError("");
  }

  // تأكيد الحذف
  async function confirmDelete() {
    if (!selectedCategory) return;

    try {
      await deleteMutation.mutateAsync(selectedCategory.id);
      closeDeleteModal();
    } catch (error) {
      const errorCode = error.response?.data?.code;

      if (errorCode === "category_in_use") {
        setDeleteError("لا يمكن حذف هذا التصنيف لأنه مرتبط بمنتجات حالياً.");
      } else {
        setDeleteError(
          error.response?.data?.message ||
            "حدث خطأ أثناء حذف التصنيف. حاول مرة أخرى.",
        );
      }
    }
  }

  return (
    <>
      <div className="flex flex-col gap-6">
        {/* عنوان الصفحة وزر الإضافة */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <SectionHeading
            title="إدارة التصنيفات"
            description="التصنيفات الظاهرة في فلاتر الكتالوج"
            size="lg"
          />

          <Button className="shrink-0" onClick={openAddModal}>
            <Plus size={18} />
            إضافة تصنيف
          </Button>
        </div>

        {/* حالات جلب البيانات */}
        {isLoading ? (
          <div className="rounded-xl bg-white p-8 text-center text-text-muted">
            جاري تحميل التصنيفات...
          </div>
        ) : isError ? (
          <div className="flex flex-col items-center gap-4 rounded-xl bg-white p-8 text-center">
            <p className="text-sm text-red-600">
              {error.response?.data?.message ||
                "حدث خطأ أثناء تحميل التصنيفات."}
            </p>

            <Button variant="outline" onClick={() => refetch()}>
              إعادة المحاولة
            </Button>
          </div>
        ) : (
          <CategoriesTable
            categories={categories}
            onEdit={openEditModal}
            onDelete={openDeleteModal}
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={totalItems}
            pageLimit={PAGE_LIMIT}
            onPageChange={setCurrentPage}
          />
        )}
      </div>

      {/* إضافة / تعديل تصنيف */}
      <CategoryFormModal
        isOpen={isFormModalOpen}
        onClose={closeFormModal}
        category={selectedCategory}
      />

      {/* تأكيد الحذف */}
      <Modal
        isOpen={Boolean(selectedCategory) && !isFormModalOpen}
        onClose={closeDeleteModal}
        title="حذف التصنيف"
        description="هل أنت متأكد من حذف هذا التصنيف؟"
        size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={closeDeleteModal}
              disabled={deleteMutation.isPending}
            >
              إلغاء
            </Button>

            <Button
              variant="danger"
              onClick={confirmDelete}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? "جاري الحذف..." : "تأكيد الحذف"}
            </Button>
          </div>
        }
      >
        <div className="flex flex-col gap-3">
          <p className="text-sm leading-7 text-text-muted">
            هل تريد حذف التصنيف{" "}
            <strong className="text-text-primary">
              {selectedCategory?.name}
            </strong>
            ؟
          </p>

          {deleteError && (
            <p role="alert" className="text-sm text-red-600">
              {deleteError}
            </p>
          )}
        </div>
      </Modal>
    </>
  );
}

export default Categories;

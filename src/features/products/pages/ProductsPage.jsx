import { useState } from "react";
import { Plus } from "lucide-react";

import { Button, SectionHeading } from "../../../components/ui";
import ConfirmDeleteModal from "../../../components/shared/ConfirmDeleteModal";

import AddProductModal from "../components/AddProductModal";
import ProductsTable from "../components/ProductsTable";

import {
  useCategories,
  useProducts,
} from "../../../hooks/products/useProducts";
import { useGetProduct } from "../../../hooks/products/useGetProduct";
import { useSetProduct } from "../../../hooks/products/useSetProduct";
import { useUpdateProduct } from "../../../hooks/products/useUpdateProduct";
import { useDeleteProduct } from "../../../hooks/products/useDeleteProduct";
import { getApiErrorMessage } from "../data/productErrors";

const ITEMS_PER_PAGE = 5;

const TYPE_FILTERS = [
  { id: "all", label: "الكل" },
  { id: "bundle", label: "باقات الألعاب" },
  { id: "strategy", label: "ألعاب استراتيجية" },
];

function Products() {
  const [typeFilter, setTypeFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);

  // جلب التصنيفات والمنتجات من السيرفر
  const { data: categories = [] } = useCategories();
  const { data } = useProducts({
    page: currentPage,
    limit: ITEMS_PER_PAGE,
    type: typeFilter,
  });

  // جلب التفاصيل الكاملة للمنتج عند فتح نافذة التعديل
  const { data: editingProductDetails, isLoading: isLoadingDetails } =
    useGetProduct(editingProductId);

  const setProductMutation = useSetProduct();
  const updateProductMutation = useUpdateProduct();
  const deleteProductMutation = useDeleteProduct();

  const products = data?.items || [];
  const totalCount = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 1;
  const startItem =
    totalCount === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const endItem = Math.min(currentPage * ITEMS_PER_PAGE, totalCount);

  function handleFilterChange(filterId) {
    setTypeFilter(filterId);
    setCurrentPage(1);
  }

  function handleOpenAddModal() {
    setEditingProductId(null);
    setIsProductModalOpen(true);
  }

  function handleEdit(product) {
    setEditingProductId(product.id);
    setIsProductModalOpen(true);
  }

  function handleCloseProductModal() {
    setIsProductModalOpen(false);
    setEditingProductId(null);
  }

  // لا نلتقط الخطأ هنا: النافذة تعالجه لتحدد الصورة الناقصة بدقة
  async function handleSaveProduct(payload) {
    if (editingProductId) {
      await updateProductMutation.mutateAsync({
        id: editingProductId,
        payload,
      });
    } else {
      await setProductMutation.mutateAsync(payload);
      setCurrentPage(1);
    }

    handleCloseProductModal();
  }

  async function confirmDelete() {
    if (!productToDelete) return;
    try {
      await deleteProductMutation.mutateAsync(productToDelete.id);
      setProductToDelete(null);
    } catch (err) {
      alert(getApiErrorMessage(err, "حدث خطأ أثناء حذف المنتج"));
    }
  }

  const isSaving =
    setProductMutation.isPending || updateProductMutation.isPending;

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div className="flex flex-col gap-3">
            <SectionHeading title="إدارة المنتجات والباقات" size="lg" />

            <div className="flex flex-wrap items-center gap-2">
              {TYPE_FILTERS.map((filter) => {
                const isActive = typeFilter === filter.id;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => handleFilterChange(filter.id)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                      isActive
                        ? "bg-slate-900 text-white"
                        : "border border-border-neutral bg-surface text-text-muted hover:text-text-primary"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <Button className="shrink-0" onClick={handleOpenAddModal}>
            <Plus size={18} />
            إضافة منتج
          </Button>
        </div>

        <ProductsTable
          products={products}
          totalCount={totalCount}
          currentPage={currentPage}
          totalPages={totalPages}
          startItem={startItem}
          endItem={endItem}
          onPageChange={setCurrentPage}
          onEdit={handleEdit}
          onDelete={(product) => setProductToDelete(product)}
        />
      </div>

      <AddProductModal
        isOpen={isProductModalOpen}
        onClose={handleCloseProductModal}
        onSave={handleSaveProduct}
        initialData={editingProductId ? editingProductDetails : null}
        categories={categories}
        isLoadingData={Boolean(editingProductId) && isLoadingDetails}
        isSaving={isSaving}
      />

      <ConfirmDeleteModal
        isOpen={Boolean(productToDelete)}
        onClose={() => setProductToDelete(null)}
        onConfirm={confirmDelete}
        title="حذف المنتج"
        message={`هل أنت متأكد من حذف ${productToDelete?.name}؟`}
      />
    </>
  );
}

export default Products;
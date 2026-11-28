import { useState } from "react";
import { Plus } from "lucide-react";

import { Button,  SectionHeading } from "../../../components/ui";

import AddProductModal from "../components/AddProductModal";
import ProductsTable from "../components/ProductsTable";
import { initialProducts } from "../data/productsData";
import ConfirmDeleteModal from "../../../components/shared/ConfirmDeleteModal";
const ITEMS_PER_PAGE = 5;

const TYPE_FILTERS = [
  { id: "all", label: "الكل" },
  { id: "bundle", label: "باقات الألعاب" },
  { id: "strategy", label: "ألعاب استراتيجية" },
];

function Products() {
  const [products, setProducts] = useState(initialProducts);
  const [typeFilter, setTypeFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);

  const filteredProducts =
    typeFilter === "all"
      ? products
      : products.filter((item) => item.type === typeFilter);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE),
  );

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );
  const startItem =
  filteredProducts.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;
const endItem = Math.min(currentPage * ITEMS_PER_PAGE, filteredProducts.length);

  function handleFilterChange(filterId) {
    setTypeFilter(filterId);
    setCurrentPage(1);
  }

  function handleOpenAddModal() {
    setEditingProduct(null);
    setIsProductModalOpen(true);
  }

  function handleEdit(product) {
    setEditingProduct(product);
    setIsProductModalOpen(true);
  }

  function handleCloseProductModal() {
    setIsProductModalOpen(false);
    setEditingProduct(null);
  }

  function handleSaveProduct(payload) {
    const normalizedData = {
      ...payload,
      rentalPrice: Number(payload.rentalPrice),
      purchasePrice: Number(payload.purchasePrice),
      totalQuantity: Number(payload.totalQuantity),
      availableQuantity: Number(payload.availableQuantity),
    };

    if (editingProduct) {
      setProducts((current) =>
        current.map((item) =>
          item.id === editingProduct.id
            ? { ...item, ...normalizedData }
            : item,
        ),
      );
    } else {
      const newProduct = {
        id: Date.now(),
        ...normalizedData,
      };
      setProducts((current) => [newProduct, ...current]);
      setCurrentPage(1);
    }

    handleCloseProductModal();
  }

  function confirmDelete() {
    if (!productToDelete) return;

    setProducts((current) =>
      current.filter((item) => item.id !== productToDelete.id),
    );
    setProductToDelete(null);
  }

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
          products={paginatedProducts}
          totalCount={filteredProducts.length}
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
        initialData={editingProduct}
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
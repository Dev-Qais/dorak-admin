import { useState } from "react";
import { Plus } from "lucide-react";

import { Button, Input, Modal, SectionHeading } from "../../../components/ui";

import CategoriesTable from "../components/CategoriesTable";
import { initialCategories } from "../data/categoriesData";

function Categories() {
  const [categories, setCategories] = useState(initialCategories);

  const [modalMode, setModalMode] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [form, setForm] = useState({
    name: "",
    slug: "",
  });

  function closeModal() {
    setModalMode(null);
    setSelectedCategory(null);
    setForm({ name: "", slug: "" });
  }

  function handleAdd() {
    setSelectedCategory(null);
    setForm({ name: "", slug: "" });
    setModalMode("add");
  }

  function handleEdit(category) {
    setSelectedCategory(category);
    setForm({
      name: category.name,
      slug: category.slug,
    });
    setModalMode("edit");
  }

  function handleDelete(category) {
    setSelectedCategory(category);
    setModalMode("delete");
  }

  function handleFormChange(event) {
    const { name, value } = event.target;

    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const name = form.name.trim();
    const slug = form.slug.trim();

    if (!name || !slug) return;

    if (modalMode === "add") {
      const newCategory = {
        id: Date.now(),
        name,
        slug,
        productsCount: 0,
        createdAt: new Date().toLocaleDateString("en-CA").replaceAll("-", "/"),
      };

      setCategories((current) => [...current, newCategory]);
    }

    if (modalMode === "edit" && selectedCategory) {
      setCategories((current) =>
        current.map((category) =>
          category.id === selectedCategory.id
            ? { ...category, name, slug }
            : category,
        ),
      );
    }

    closeModal();
  }

  function confirmDelete() {
    if (!selectedCategory) return;

    setCategories((current) =>
      current.filter((category) => category.id !== selectedCategory.id),
    );

    closeModal();
  }

  const isFormModal = modalMode === "add" || modalMode === "edit";

  return (
    <>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <SectionHeading
            title="إدارة التصنيفات"
            description="التصنيفات الظاهرة في فلاتر الكتالوج"
            size="lg"
          />

          <Button className="shrink-0" onClick={handleAdd}>
            <Plus size={18} />
            إضافة تصنيف
          </Button>
        </div>

        <CategoriesTable
          categories={categories}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>

      <Modal
        isOpen={isFormModal}
        onClose={closeModal}
        title={modalMode === "edit" ? "تعديل التصنيف" : "إضافة تصنيف جديد"}
        description="أدخل بيانات التصنيف المطلوبة."
        size="md"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={closeModal}>
              إلغاء
            </Button>

            <Button type="submit" form="category-form">
              {modalMode === "edit" ? "حفظ التعديلات" : "إضافة التصنيف"}
            </Button>
          </div>
        }
      >
        <form
          id="category-form"
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          <Input
            label="اسم التصنيف"
            name="name"
            placeholder="مثال: ألعاب استراتيجية"
            value={form.name}
            onChange={handleFormChange}
            required
          />

          <Input
            label="المعرّف (Slug)"
            name="slug"
            placeholder="مثال: strategy-games"
            value={form.slug}
            onChange={handleFormChange}
            required
            dir="ltr"
          />
        </form>
      </Modal>

      <Modal
        isOpen={modalMode === "delete"}
        onClose={closeModal}
        title="حذف التصنيف"
        description="هل أنت متأكد من حذف هذا التصنيف؟"
        size="sm"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={closeModal}>
              إلغاء
            </Button>

            <Button variant="danger" onClick={confirmDelete}>
              تأكيد الحذف
            </Button>
          </div>
        }
      >
        <p className="text-sm leading-7 text-text-muted">
          سيتم حذف التصنيف{" "}
          <strong className="text-text-primary">
            {selectedCategory?.name}
          </strong>{" "}
          من البيانات التجريبية الحالية.
        </p>
      </Modal>
    </>
  );
}

export default Categories;

import { useEffect, useState } from "react";
import { Button, Input, Modal } from "../../../components/ui";
import useCreateCategory from "../../../hooks/categories/useCreateCategory";
import useUpdateCategory from "../../../hooks/categories/useUpdateCategory";

function CategoryFormModal({ isOpen, onClose, category = null }) {
  const isEditMode = Boolean(category);

  const [form, setForm] = useState({
    name: "",
    slug: "",
  });

  const [errors, setErrors] = useState({});

  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();

  const mutation = isEditMode ? updateMutation : createMutation;

  useEffect(() => {
    if (!isOpen) return;

    setForm({
      name: category?.name || "",
      slug: category?.slug || "",
    });

    setErrors({});
  }, [isOpen, category]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
      general: "",
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const name = form.name.trim();
    const slug = form.slug.trim();

    const nextErrors = {};

    if (!name) nextErrors.name = "اسم التصنيف مطلوب";

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const payload = {
      name,
      ...(slug ? { slug } : {}),
    };

    try {
      if (isEditMode) {
        await updateMutation.mutateAsync({
          id: category.id,
          ...payload,
        });
      } else {
        await createMutation.mutateAsync(payload);
      }

      onClose();
    } catch (error) {
      const responseData = error.response?.data;

      const apiMessage = responseData?.message || "حدث خطأ أثناء حفظ التصنيف";

      if (responseData?.code === "name_taken") {
        setErrors({ name: "اسم التصنيف مستخدم مسبقاً" });
      } else if (responseData?.code === "slug_taken") {
        setErrors({ slug: "المعرّف مستخدم مسبقاً" });
      } else {
        setErrors({ general: apiMessage });
      }
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? "تعديل التصنيف" : "إضافة تصنيف جديد"}
      description="أدخل بيانات التصنيف المطلوبة."
      size="md"
      footer={
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            إلغاء
          </Button>

          <Button
            type="submit"
            form="category-form"
            disabled={mutation.isPending}
          >
            {mutation.isPending
              ? "جارٍ الحفظ..."
              : isEditMode
                ? "حفظ التعديلات"
                : "إضافة التصنيف"}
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
          onChange={handleChange}
          error={errors.name}
          required
        />

        <Input
          label="المعرّف (Slug)"
          name="slug"
          placeholder="مثال: strategy-games"
          value={form.slug}
          onChange={handleChange}
          error={errors.slug}
          dir="ltr"
        />

        {errors.general && (
          <p role="alert" className="text-sm text-red-500">
            {errors.general}
          </p>
        )}
      </form>
    </Modal>
  );
}

export default CategoryFormModal;

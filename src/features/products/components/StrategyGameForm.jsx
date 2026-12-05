
import { useState } from "react";
import { ImagePlus, X, Star } from "lucide-react";
import { Input, Select } from "../../../components/ui";

function TextAreaField({ label, name, value, onChange, error, rows = 3 }) {
  return (
    <div className="flex w-full flex-col gap-2">
      <label htmlFor={name} className="text-sm font-semibold text-text-primary">
        {label}
      </label>

      <textarea
        id={name}
        name={name}
        rows={rows}
        value={value}
        onChange={(event) => onChange(name, event.target.value)}
        className={`w-full resize-y rounded-xl border bg-surface px-3 py-3 text-sm text-text-primary outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 ${
          error ? "border-red-500" : "border-border-neutral"
        }`}
      />

      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function ImageUploader({ images = [], onImagesChange, label }) {
  const [previews, setPreviews] = useState({});

  const getKey = (file) =>
    `${file.name}-${file.size}-${file.lastModified}`;

  const handleFiles = (event) => {
    const files = Array.from(event.target.files || []);
    const remaining = 4 - images.length;
    const accepted = files.slice(0, remaining);

    accepted.forEach((file) => {
      const reader = new FileReader();

      reader.onload = () => {
        setPreviews((current) => ({
          ...current,
          [getKey(file)]: reader.result,
        }));
      };

      reader.readAsDataURL(file);
    });

    if (accepted.length) {
      onImagesChange((current) => [...current, ...accepted]);
    }

    event.target.value = "";
  };

  const removeImage = (index) => {
    onImagesChange((current) => current.filter((_, i) => i !== index));
  };

  const setCover = (index) => {
    onImagesChange((current) => {
      const updated = [...current];
      const [selected] = updated.splice(index, 1);
      updated.unshift(selected);
      return updated;
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-text-primary">{label}</p>

        <span className="text-xs text-text-muted">
          {images.length}/4 صور
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {images.map((image, index) => {
          const preview =
            image instanceof File
              ? previews[getKey(image)]
              : image;

          return (
            <div
              key={`${index}-${image.name || image}`}
              className="relative overflow-hidden rounded-xl border border-border-neutral bg-admin"
            >
              {preview ? (
                <img
                  src={preview}
                  alt={`صورة اللعبة ${index + 1}`}
                  className="aspect-square w-full object-cover"
                />
              ) : (
                <div className="flex aspect-square items-center justify-center text-xs text-text-muted">
                  جاري تحميل المعاينة...
                </div>
              )}

              {index === 0 && (
                <span className="absolute right-2 top-2 flex items-center gap-1 rounded-lg bg-brand-primary px-2 py-1 text-[10px] font-bold text-white">
                  <Star size={11} fill="currentColor" />
                  الغلاف
                </span>
              )}

              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-1 bg-black/60 p-2">
                {index !== 0 ? (
                  <button
                    type="button"
                    onClick={() => setCover(index)}
                    className="text-[10px] font-semibold text-white hover:text-yellow-300"
                  >
                    جعلها غلافاً
                  </button>
                ) : (
                  <span className="text-[10px] text-white">
                    صورة الغلاف
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="rounded-md p-1 text-white hover:bg-red-500"
                  aria-label="حذف الصورة"
                >
                  <X size={15} />
                </button>
              </div>
            </div>
          );
        })}

        {images.length < 4 && (
          <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-neutral bg-surface text-center transition hover:border-brand-primary">
            <ImagePlus className="text-brand-primary" size={24} />

            <span className="text-xs font-semibold text-text-primary">
              إضافة صورة
            </span>

            <span className="text-[10px] text-text-muted">
              {4 - images.length} متبقية
            </span>

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              multiple
              onChange={handleFiles}
              className="hidden"
            />
          </label>
        )}
      </div>

      <p className="text-xs text-text-muted">
        أول صورة هي غلاف اللعبة. اضغط على "جعلها غلافاً" لتغيير الغلاف.
      </p>
    </div>
  );
}

function StrategyGameForm({
  form,
  onChange,
  images,
  onImagesChange,
  errors,
  categories = [],
  isEditMode = false,
}) {
  const field = (name, value) => onChange(name, value);

  const categoryOptions = categories.map((cat) => ({
    value: cat.id,
    label: cat.name,
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="التصنيف"
          name="category"
          value={form.category}
          onChange={(event) => field("category", event.target.value)}
          options={categoryOptions}
          error={errors.category}
        />

        <Input
          label="اسم اللعبة"
          name="name"
          value={form.name}
          onChange={(event) => field("name", event.target.value)}
          placeholder="مثال: كاتان — Catan"
          error={errors.name}
          required
        />
      </div>

      <ImageUploader
        label="صور اللعبة (الغلاف وصور المكونات)"
        images={images}
        onImagesChange={onImagesChange}
      />

      <TextAreaField
        label="وصف اللعبة"
        name="description"
        value={form.description}
        onChange={field}
        error={errors.description}
        rows={3}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input
          label="مدة اللعب (بالدقائق)"
          name="duration"
          value={form.duration}
          onChange={(event) => field("duration", event.target.value)}
          placeholder="60"
          error={errors.duration}
        />

        <Input
          label="عدد اللاعبين"
          name="players"
          value={form.players}
          onChange={(event) => field("players", event.target.value)}
          placeholder="3-4"
          error={errors.players}
        />

        <Input
          label="العمر الأدنى"
          name="age"
          value={form.age}
          onChange={(event) => field("age", event.target.value)}
          placeholder="10"
          error={errors.age}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="سعر الشراء المباشر (ل.س)"
          name="purchasePrice"
          type="number"
          value={form.purchasePrice}
          onChange={(event) => field("purchasePrice", event.target.value)}
          placeholder="480000"
          error={errors.purchasePrice}
        />

        <Input
          label="سعر الإيجار الأسبوعي (ل.س)"
          name="rentalPrice"
          type="number"
          value={form.rentalPrice}
          onChange={(event) => field("rentalPrice", event.target.value)}
          placeholder="55000"
          error={errors.rentalPrice}
        />

        <Input
          label="الكمية الإجمالية"
          name="totalQuantity"
          type="number"
          min="0"
          value={form.totalQuantity}
          onChange={(event) => field("totalQuantity", event.target.value)}
          error={errors.totalQuantity}
        />

        <Input
          label="الكمية المتاحة"
          name="availableQuantity"
          type="number"
          value={isEditMode ? form.availableQuantity : form.totalQuantity}
          placeholder="يُحسب تلقائياً"
          disabled
        />
      </div>

      <Input
        label="رابط فيديو القواعد"
        name="videoUrl"
        type="url"
        value={form.videoUrl}
        onChange={(event) => field("videoUrl", event.target.value)}
        placeholder="https://youtube.com/..."
      />

      <TextAreaField
        label="دليل اللعب"
        name="guide"
        value={form.guide}
        onChange={field}
        rows={4}
      />

      <TextAreaField
        label="قائمة جرد القطع (كل قطعة بسطر)"
        name="inventory"
        value={form.inventory}
        onChange={field}
        rows={5}
      />
    </div>
  );
}

export default StrategyGameForm;

import { ImagePlus, X } from "lucide-react";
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

function ImageUploader({ images, onImagesChange, label }) {
  const handleFiles = (event) => {
    const files = Array.from(event.target.files || []);
    onImagesChange((current) => [...current, ...files]);
    event.target.value = "";
  };

  const removeImage = (index) => {
    onImagesChange((current) => current.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-text-primary">{label}</p>

      <label className="flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-neutral bg-surface p-4 text-center transition hover:border-brand-primary">
        <ImagePlus className="text-brand-primary" size={22} />
        <span className="text-sm text-text-primary">
          اسحب الصور هنا أو اضغط للرفع
        </span>
        <span className="text-xs text-text-muted">PNG, JPG</span>
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
          onChange={handleFiles}
          className="hidden"
        />
      </label>

      {images.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {images.map((file, index) => (
            <div
              key={`${file.name}-${index}`}
              className="flex max-w-full items-center gap-2 rounded-lg border border-border-neutral bg-surface px-3 py-2"
            >
              <span className="max-w-40 truncate text-xs">{file.name}</span>
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="text-text-muted hover:text-red-500"
                aria-label="حذف الصورة"
              >
                <X size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StrategyGameForm({ form, onChange, images, onImagesChange, errors }) {
  const field = (name, value) => onChange(name, value);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Select
          label="التصنيف"
          name="category"
          value={form.category}
          onChange={(e) => field("category", e.target.value)}
          options={[{ value: "strategy", label: "ألعاب استراتيجية" }]}
        />
        <Input
          label="اسم اللعبة"
          name="name"
          value={form.name}
          onChange={(e) => field("name", e.target.value)}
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
          label="مدة اللعب"
          name="duration"
          value={form.duration}
          onChange={(e) => field("duration", e.target.value)}
          placeholder="60 دقيقة"
          error={errors.duration}
        />
        <Input
          label="عدد اللاعبين"
          name="players"
          value={form.players}
          onChange={(e) => field("players", e.target.value)}
          placeholder="3-4"
          error={errors.players}
        />
        <Input
          label="الفئة العمرية"
          name="age"
          value={form.age}
          onChange={(e) => field("age", e.target.value)}
          placeholder="+10"
          error={errors.age}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="سعر الشراء المباشر (ل.س)"
          name="purchasePrice"
          type="number"
          value={form.purchasePrice}
          onChange={(e) => field("purchasePrice", e.target.value)}
          placeholder="480000"
          error={errors.purchasePrice}
        />
        <Input
          label="سعر الإيجار الأسبوعي (ل.س)"
          name="rentalPrice"
          type="number"
          value={form.rentalPrice}
          onChange={(e) => field("rentalPrice", e.target.value)}
          placeholder="55000"
          error={errors.rentalPrice}
        />
        <Input
          label="الكمية الإجمالية"
          name="totalQuantity"
          type="number"
          min="0"
          value={form.totalQuantity}
          onChange={(e) => field("totalQuantity", e.target.value)}
          error={errors.totalQuantity}
        />
        <Input
          label="الكمية المتاحة"
          name="availableQuantity"
          type="number"
          min="0"
          value={form.availableQuantity}
          onChange={(e) => field("availableQuantity", e.target.value)}
          error={errors.availableQuantity}
        />
      </div>

      <Input
        label="رابط فيديو القواعد"
        name="videoUrl"
        type="url"
        value={form.videoUrl}
        onChange={(e) => field("videoUrl", e.target.value)}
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

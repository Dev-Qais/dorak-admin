import { useEffect, useState } from "react";
import { ImagePlus, Upload, X } from "lucide-react";
import { Input, Select } from "../../../components/ui";

function TextAreaField({ label, name, value, onChange, rows = 3 }) {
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
        className="w-full resize-y rounded-xl border border-border-neutral bg-surface px-3 py-3 text-sm text-text-primary outline-none transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10"
      />
    </div>
  );
}

function ImageTile({ file, label, onRemove }) {
  const [preview, setPreview] = useState("");

  // Keep the preview URL synchronized with the selected file and release it on change.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }

    if (typeof file === "string") {
      setPreview(file);
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);
  /* eslint-enable react-hooks/set-state-in-effect */

  return (
    <div className="relative flex h-[84px] w-[84px] shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl border border-border-neutral bg-admin">
      {preview ? (
        <img
          src={preview}
          alt={label}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <>
          <ImagePlus size={22} className="text-text-muted" />
          <span className="mt-1 text-[11px] font-semibold text-text-muted">
            {label}
          </span>
        </>
      )}

      {file && (
        <>
          <span className="absolute inset-x-0 bottom-0 truncate bg-text-primary/70 px-1 py-1 text-center text-[10px] text-white">
            {label}
          </span>

          <button
            type="button"
            onClick={onRemove}
            aria-label={`حذف ${label}`}
            className="absolute left-1 top-1 rounded-full bg-surface p-1 text-text-primary shadow"
          >
            <X size={12} />
          </button>
        </>
      )}
    </div>
  );
}

function ImageUploader({ images, onImagesChange }) {
  const addFiles = (files) => {
    const selectedFiles = Array.from(files).filter((file) =>
      ["image/png", "image/jpeg", "image/webp"].includes(file.type),
    );

    if (!selectedFiles.length) return;

    onImagesChange((current) => {
      let cover = current.cover;
      const contents = [...current.contents];

      selectedFiles.forEach((file) => {
        if (!cover) {
          cover = file;
        } else {
          contents.push(file);
        }
      });

      return { cover, contents };
    });
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-semibold text-text-primary">
        صور البوكس (الغلاف والمحتويات)
      </p>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex shrink-0 gap-3">
          <ImageTile
            file={images.cover}
            label="غلاف البوكس"
            onRemove={() =>
              onImagesChange((current) => ({
                ...current,
                cover: null,
              }))
            }
          />

          {images.contents.map((file, index) => (
            <ImageTile
              key={`${typeof file === "string" ? file : file.name}-${index}`}
              file={file}
              label={`صورة ${index + 2}`}
              onRemove={() =>
                onImagesChange((current) => ({
                  ...current,
                  contents: current.contents.filter((_, i) => i !== index),
                }))
              }
            />
          ))}
        </div>

        <label
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            addFiles(event.dataTransfer.files);
          }}
          className="flex min-h-[84px] min-w-0 flex-1 cursor-pointer items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-border-neutral bg-surface px-4 py-4 text-center transition hover:border-brand-primary hover:bg-brand-primary-soft/30"
        >
          <span className="text-sm font-semibold text-text-muted">
            اسحب صور البوكس هنا أو اضغط للرفع
            <span className="mr-1 text-xs">(PNG, JPG, WEBP)</span>
          </span>

          <Upload size={20} className="shrink-0 text-brand-primary" />

          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            multiple
            onChange={(event) => {
              addFiles(event.target.files);
              event.target.value = "";
            }}
            className="hidden"
          />
        </label>
      </div>
    </div>
  );
}

function BundleForm({
  form,
  onChange,
  images,
  onImagesChange,
  games,
  activeGame,
  onActiveGameChange,
  onGameChange,
  errors,
  categories = [],
  isEditMode = false,
}) {
  const field = (name, value) => onChange(name, value);
  const currentGame = games[activeGame];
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
          label="اسم الباقة"
          name="name"
          value={form.name}
          onChange={(event) => field("name", event.target.value)}
          placeholder="باقة سهرة العائلة"
          error={errors.name}
          required
        />
      </div>

      <ImageUploader images={images} onImagesChange={onImagesChange} />

      <TextAreaField
        label="وصف الباقة"
        name="description"
        value={form.description}
        onChange={field}
        rows={3}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input
          label="مدة اللعب (بالدقائق)"
          name="duration"
          value={form.duration}
          onChange={(event) => field("duration", event.target.value)}
          placeholder="30"
          error={errors.duration}
        />

        <Input
          label="عدد اللاعبين"
          name="players"
          value={form.players}
          onChange={(event) => field("players", event.target.value)}
          placeholder="2-6"
          error={errors.players}
        />

        <Input
          label="العمر الأدنى"
          name="age"
          value={form.age}
          onChange={(event) => field("age", event.target.value)}
          placeholder="8"
          error={errors.age}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="سعر شراء الباقة كاملة (ل.س)"
          name="purchasePrice"
          type="number"
          min="0"
          value={form.purchasePrice}
          onChange={(event) => field("purchasePrice", event.target.value)}
          error={errors.purchasePrice}
        />

        <Input
          label="سعر الإيجار الأسبوعي (ل.س)"
          name="rentalPrice"
          type="number"
          min="0"
          value={form.rentalPrice}
          onChange={(event) => field("rentalPrice", event.target.value)}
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

      <section className="space-y-4 rounded-xl border border-border-neutral bg-surface p-3 sm:p-5">
        <div>
          <h3 className="font-bold text-text-primary">
            الألعاب الثلاث داخل الباقة (إلزامي)
          </h3>

          <p className="mt-1 text-xs text-text-muted">
            أضف بيانات كل لعبة على حدة
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 rounded-lg bg-admin p-1">
          {games.map((game, index) => (
            <button
              key={index}
              type="button"
              onClick={() => onActiveGameChange(index)}
              className={`rounded-md px-2 py-2 text-xs font-semibold transition sm:text-sm ${
                activeGame === index
                  ? "bg-surface text-brand-primary shadow-sm"
                  : "text-text-muted hover:text-text-primary"
              }`}
            >
              {game.name?.trim() || `اللعبة ${index + 1}`}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_180px]">
            <Input
              label="اسم اللعبة"
              name={`game-${activeGame}-name`}
              value={currentGame.name}
              onChange={(event) => onGameChange("name", event.target.value)}
              placeholder="أونو — Uno"
              error={errors[`game-${activeGame}-name`]}
              required
            />

            <Input
              label="سعر الشراء المنفرد (ل.س)"
              name={`game-${activeGame}-price`}
              type="number"
              min="1"
              value={currentGame.singlePurchasePrice}
              onChange={(event) =>
                onGameChange("singlePurchasePrice", event.target.value)
              }
              error={errors[`game-${activeGame}-singlePurchasePrice`]}
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-semibold text-text-primary">
              صورة اللعبة
            </label>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border-neutral bg-surface p-3 hover:border-brand-primary">
              <ImagePlus className="shrink-0 text-brand-primary" />

              <span className="min-w-0 truncate text-sm text-text-muted">
                {currentGame.image?.name ||
                  (currentGame.imageUrl
                    ? currentGame.imageUrl.split("/").pop()
                    : "اختر صورة اللعبة")}
              </span>

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(event) =>
                  onGameChange("image", event.target.files?.[0] || null)
                }
              />
            </label>
          </div>

          <Input
            label="رابط فيديو القواعد"
            name={`game-${activeGame}-video`}
            type="url"
            value={currentGame.videoUrl}
            onChange={(event) => onGameChange("videoUrl", event.target.value)}
            placeholder="https://youtube.com/..."
          />

          <TextAreaField
            label="وصف مختصر"
            name={`game-${activeGame}-description`}
            value={currentGame.description}
            onChange={(_, value) => onGameChange("description", value)}
            rows={2}
          />

          <TextAreaField
            label="دليل اللعب"
            name={`game-${activeGame}-guide`}
            value={currentGame.guide}
            onChange={(_, value) => onGameChange("guide", value)}
            rows={3}
          />

          <TextAreaField
            label="قائمة جرد القطع (كل قطعة بسطر)"
            name={`game-${activeGame}-inventory`}
            value={currentGame.inventory}
            onChange={(_, value) => onGameChange("inventory", value)}
            rows={4}
          />
        </div>
      </section>
    </div>
  );
}

export default BundleForm;
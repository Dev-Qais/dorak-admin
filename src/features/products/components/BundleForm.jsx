
import { ImagePlus, X, Star } from "lucide-react";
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

// صورة كل لعبة محفوظة داخل حالة اللعبة نفسها (imageFile / imagePreview /
// existingImageUrl)، فلا معاينة مشتركة بين تبويبات الألعاب.
// gameIndex مُمرَّر كخاصية ليبقى الفهرس صحيحاً داخل onload غير المتزامن
// حتى لو بدّل المستخدم التبويب أثناء قراءة الملف.
function GameImageUploader({ game, gameIndex, onPatchGame, error }) {
  const newFilePreview = game.imageFile ? game.imagePreview : "";
  const keptImageUrl = game.imageRemoved ? "" : game.existingImageUrl || "";

  const previewSrc = newFilePreview || keptImageUrl;
  const hasImage = Boolean(game.imageFile) || Boolean(keptImageUrl);

  const handleFile = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      onPatchGame(gameIndex, { imagePreview: reader.result });
    };

    reader.readAsDataURL(file);

    onPatchGame(gameIndex, { imageFile: file, imageRemoved: false });
    event.target.value = "";
  };

  // الحذف الصريح يمنع إعادة إرسال الرابط القديم إلى الباك إند
  const removeImage = () => {
    onPatchGame(gameIndex, {
      imageFile: null,
      imagePreview: "",
      imageRemoved: true,
    });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-text-primary">صورة اللعبة</p>

        <span className="text-xs text-text-muted">
          {hasImage ? "1/1 صورة" : "0/1 صورة"}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {hasImage ? (
          <div className="relative overflow-hidden rounded-xl border border-border-neutral bg-admin">
            {previewSrc ? (
              <img
                src={previewSrc}
                alt="صورة اللعبة"
                className="aspect-square w-full object-cover"
              />
            ) : (
              <div className="flex aspect-square items-center justify-center text-xs text-text-muted">
                جاري تحميل المعاينة...
              </div>
            )}

            <span className="absolute right-2 top-2 flex items-center gap-1 rounded-lg bg-brand-primary px-2 py-1 text-[10px] font-bold text-white">
              <Star size={11} fill="currentColor" />
              صورة اللعبة
            </span>

            <button
              type="button"
              onClick={removeImage}
              className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-black/60 p-2 text-[10px] font-semibold text-white hover:bg-red-500"
            >
              <X size={14} />
              حذف الصورة
            </button>
          </div>
        ) : (
          <label className="flex aspect-square cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-neutral bg-surface text-center transition hover:border-brand-primary">
            <ImagePlus className="text-brand-primary" size={24} />

            <span className="text-xs font-semibold text-text-primary">
              إضافة صورة
            </span>

            <span className="text-[10px] text-text-muted">صورة واحدة فقط</span>

            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFile}
              className="hidden"
            />
          </label>
        )}
      </div>

      {error ? (
        <p className="text-xs text-red-500">{error}</p>
      ) : (
        <p className="text-xs text-text-muted">أضف صورة واحدة فقط لهذه اللعبة.</p>
      )}
    </div>
  );
}

function BundleForm({
  form,
  onChange,
  games,
  activeGame,
  onActiveGameChange,
  onGameChange,
  onPatchGame,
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
            أضف بيانات وصورة واحدة لكل لعبة على حدة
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

          <GameImageUploader
            key={`game-image-${activeGame}`}
            game={currentGame}
            gameIndex={activeGame}
            onPatchGame={onPatchGame}
            error={errors[`game-${activeGame}-image`]}
          />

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

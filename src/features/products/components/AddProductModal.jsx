import { useState } from "react";
import { Package, Gamepad2 } from "lucide-react";
import StrategyGameForm from "./StrategyGameForm";
import BundleForm from "./BundleForm";
import { Button, Modal } from "../../../components/ui";

const createStrategyForm = () => ({
  category: "strategy",
  name: "",
  description: "",
  duration: "",
  players: "",
  age: "",
  purchasePrice: "",
  rentalPrice: "",
  totalQuantity: "",
  availableQuantity: "",
  videoUrl: "",
  guide: "",
  inventory: "",
});

const createBundleForm = () => ({
  category: "family",
  name: "",
  description: "",
  duration: "",
  players: "",
  age: "",
  purchasePrice: "",
  rentalPrice: "",
  totalQuantity: "",
  availableQuantity: "",
});

const createGame = () => ({
  name: "",
  singlePurchasePrice: "",
  videoUrl: "",
  description: "",
  guide: "",
  inventory: "",
  image: null,
});

const initialGames = () => [createGame(), createGame(), createGame()];

function AddProductModal({ isOpen, onClose, onSave }) {
  const [productType, setProductType] = useState("bundle");

  const [strategyForm, setStrategyForm] = useState(createStrategyForm);
  const [bundleForm, setBundleForm] = useState(createBundleForm);

  // الصور أصبحت كائناً يحتوي الغلاف وصور المحتويات
  const [strategyImages, setStrategyImages] = useState({
    cover: null,
    contents: [],
  });

  const [bundleImages, setBundleImages] = useState({
    cover: null,
    contents: [],
  });

  const [games, setGames] = useState(initialGames);
  const [activeGame, setActiveGame] = useState(0);
  const [errors, setErrors] = useState({});

  const isBundle = productType === "bundle";
  const currentForm = isBundle ? bundleForm : strategyForm;

  const updateForm = (field, value) => {
    const setter = isBundle ? setBundleForm : setStrategyForm;

    setter((current) => ({
      ...current,
      [field]: value,
    }));

    setErrors((current) => ({
      ...current,
      [field]: "",
    }));
  };

  const updateGame = (field, value) => {
    setGames((current) =>
      current.map((game, index) =>
        index === activeGame ? { ...game, [field]: value } : game,
      ),
    );

    setErrors((current) => ({
      ...current,
      [`game-${activeGame}-${field}`]: "",
    }));
  };

  const validate = () => {
    const nextErrors = {};

    const requiredFields = [
      "name",
      "description",
      "duration",
      "players",
      "age",
      "purchasePrice",
      "rentalPrice",
      "totalQuantity",
      "availableQuantity",
    ];

    requiredFields.forEach((field) => {
      if (!String(currentForm[field] ?? "").trim()) {
        nextErrors[field] = "هذا الحقل مطلوب";
      }
    });

    if (
      Number(currentForm.availableQuantity) > Number(currentForm.totalQuantity)
    ) {
      nextErrors.availableQuantity =
        "الكمية المتاحة لا يمكن أن تتجاوز الكمية الإجمالية";
    }

    if (isBundle) {
      games.forEach((game, index) => {
        if (!game.name.trim()) {
          nextErrors[`game-${index}-name`] = "اسم اللعبة مطلوب";
        }
      });
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) return;

    const payload = isBundle
      ? {
          type: "bundle",
          ...bundleForm,
          images: bundleImages,
          games,
        }
      : {
          type: "strategy",
          ...strategyForm,
          images: strategyImages,
        };

    if (onSave) {
      await onSave(payload);
    } else {
      console.info("Mock product payload:", payload);
    }
  };

  const handleClose = () => {
    setErrors({});
    onClose();
  };

  const handleTypeChange = (type) => {
    setProductType(type);
    setErrors({});
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="إضافة منتج / باقة جديدة"
      size="xl"
      footer={
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={handleClose}>
            إلغاء
          </Button>

          <Button type="submit" form="add-product-form">
            حفظ المنتج
          </Button>
        </div>
      }
    >
      <form id="add-product-form" onSubmit={handleSubmit} className="space-y-6">
        {/* اختيار نوع المنتج */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => handleTypeChange("strategy")}
            className={`flex items-center gap-3 rounded-xl border p-4 text-right transition ${
              !isBundle
                ? "border-brand-primary bg-brand-primary-soft"
                : "border-border-neutral bg-surface"
            }`}
          >
            <Gamepad2 className="shrink-0 text-brand-primary" size={22} />

            <span>
              <span className="block text-sm font-bold">
                لعبة استراتيجية كبيرة
              </span>

              <span className="mt-1 block text-xs text-text-muted">
                متاحة للإيجار أو الشراء المباشر
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleTypeChange("bundle")}
            className={`flex items-center gap-3 rounded-xl border p-4 text-right transition ${
              isBundle
                ? "border-brand-primary bg-brand-primary-soft"
                : "border-border-neutral bg-surface"
            }`}
          >
            <Package className="shrink-0 text-brand-primary" size={22} />

            <span>
              <span className="block text-sm font-bold">
                باقة (3 ألعاب صغيرة)
              </span>

              <span className="mt-1 block text-xs text-text-muted">
                تحتوي على 3 ألعاب
              </span>
            </span>
          </button>
        </div>

        {/* الفورم حسب النوع */}
        {isBundle ? (
          <BundleForm
            form={bundleForm}
            onChange={updateForm}
            images={bundleImages}
            onImagesChange={setBundleImages}
            games={games}
            activeGame={activeGame}
            onActiveGameChange={setActiveGame}
            onGameChange={updateGame}
            errors={errors}
          />
        ) : (
          <StrategyGameForm
            form={strategyForm}
            onChange={updateForm}
            images={strategyImages}
            onImagesChange={setStrategyImages}
            errors={errors}
          />
        )}
      </form>
    </Modal>
  );
}

export default AddProductModal;

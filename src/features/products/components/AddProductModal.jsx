import { useEffect, useState } from "react";
import { Package, Gamepad2 } from "lucide-react";
import StrategyGameForm from "./StrategyGameForm";
import BundleForm from "./BundleForm";
import { Button, Modal } from "../../../components/ui";

const createStrategyForm = (defaultCategoryId = "") => ({
  category: defaultCategoryId,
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

const createBundleForm = (defaultCategoryId = "") => ({
  category: defaultCategoryId,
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
  images: [],
});

const initialGames = () => [createGame(), createGame(), createGame()];

function AddProductModal({
  isOpen,
  onClose,
  onSave,
  initialData = null,
  categories = [],
  isLoadingData = false,
  isSaving = false,
}) {
  const [productType, setProductType] = useState("bundle");

  const [strategyForm, setStrategyForm] = useState(() => createStrategyForm());
  const [bundleForm, setBundleForm] = useState(() => createBundleForm());

  const [strategyImages, setStrategyImages] = useState([]);
  const [bundleImages, setBundleImages] = useState([]);

  const [games, setGames] = useState(initialGames);
  const [activeGame, setActiveGame] = useState(0);
  const [errors, setErrors] = useState({});

  const isEditMode = Boolean(initialData);
  const isBundle = productType === "bundle";
  const currentForm = isBundle ? bundleForm : strategyForm;
  const defaultCategoryId = categories[0]?.id || "";

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!isOpen) return;

    setErrors({});
    setActiveGame(0);

    if (initialData) {
      const type = initialData.type || "bundle";
      setProductType(type);

      const existingImages = Array.isArray(initialData.images)
        ? initialData.images
        : [];

      if (type === "bundle") {
        setBundleForm({
          ...createBundleForm(defaultCategoryId),
          ...initialData,
          category: initialData.categoryId || defaultCategoryId,
          purchasePrice: String(initialData.purchasePrice ?? ""),
          rentalPrice: String(initialData.rentalPrice ?? ""),
          totalQuantity: String(initialData.totalQuantity ?? ""),
          availableQuantity: String(initialData.availableQuantity ?? ""),
        });

        setBundleImages(existingImages);

        const mappedGames = [0, 1, 2].map((index) => {
          const game = initialData.games?.[index] || {};

          return {
            ...createGame(),
            ...game,
            images: Array.isArray(game.images)
              ? game.images
              : game.image
                ? [game.image]
                : game.imageUrl
                  ? [game.imageUrl]
                  : [],
          };
        });

        setGames(mappedGames);
      } else {
        setStrategyForm({
          ...createStrategyForm(defaultCategoryId),
          ...initialData,
          category: initialData.categoryId || defaultCategoryId,
          purchasePrice: String(initialData.purchasePrice ?? ""),
          rentalPrice: String(initialData.rentalPrice ?? ""),
          totalQuantity: String(initialData.totalQuantity ?? ""),
          availableQuantity: String(initialData.availableQuantity ?? ""),
        });

        setStrategyImages(existingImages);
      }
    } else {
      setProductType("bundle");
      setStrategyForm(createStrategyForm(defaultCategoryId));
      setBundleForm(createBundleForm(defaultCategoryId));
      setStrategyImages([]);
      setBundleImages([]);
      setGames(initialGames());
    }
  }, [isOpen, initialData, defaultCategoryId]);
  /* eslint-enable react-hooks/set-state-in-effect */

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
      "category",
      "name",
      "description",
      "duration",
      "players",
      "age",
      "purchasePrice",
      "rentalPrice",
      "totalQuantity",
    ];

    requiredFields.forEach((field) => {
      if (!String(currentForm[field] ?? "").trim()) {
        nextErrors[field] = "هذا الحقل مطلوب";
      }
    });

    if (isBundle) {
      games.forEach((game, index) => {
        if (!game.name.trim()) {
          nextErrors[`game-${index}-name`] = "اسم اللعبة مطلوب";
        }

        const singlePurchasePrice = Number(game.singlePurchasePrice);

        if (!Number.isFinite(singlePurchasePrice) || singlePurchasePrice <= 0) {
          nextErrors[`game-${index}-singlePurchasePrice`] =
            "أدخل سعراً أكبر من 0";
        }
      });
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) return;

    const preparedGames = games.map((game) => {
      const { image, imageUrl, ...rest } = game;

      return {
        ...rest,
        images: game.images || [],
      };
    });

    const payload = isBundle
      ? {
          type: "bundle",
          ...bundleForm,
          categoryId: bundleForm.category,
          images: bundleImages,
          games: preparedGames,
        }
      : {
          type: "strategy",
          ...strategyForm,
          categoryId: strategyForm.category,
          images: strategyImages,
        };

    if (onSave) {
      await onSave(payload);
    }
  };

  const handleClose = () => {
    if (isSaving) return;
    setErrors({});
    onClose();
  };

  const handleTypeChange = (type) => {
    if (isEditMode) return;
    setProductType(type);
    setErrors({});
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={
        isEditMode ? "تعديل بيانات المنتج / الباقة" : "إضافة منتج / باقة جديدة"
      }
      size="xl"
      footer={
        <div className="flex items-center gap-3">
          <Button variant="secondary" onClick={handleClose} disabled={isSaving}>
            إلغاء
          </Button>

          <Button
            type="submit"
            form="add-product-form"
            loading={isSaving}
            disabled={isLoadingData}
          >
            {isEditMode ? "حفظ التعديلات" : "حفظ المنتج"}
          </Button>
        </div>
      }
    >
      {isLoadingData ? (
        <div className="py-12 text-center text-sm text-text-muted">
          جاري تحميل بيانات المنتج...
        </div>
      ) : (
        <form
          id="add-product-form"
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={isEditMode}
              onClick={() => handleTypeChange("strategy")}
              className={`flex items-center gap-3 rounded-xl border p-4 text-right transition ${
                !isBundle
                  ? "border-brand-primary bg-brand-primary-soft"
                  : "border-border-neutral bg-surface"
              } ${isEditMode ? "cursor-not-allowed opacity-75" : ""}`}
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
              disabled={isEditMode}
              onClick={() => handleTypeChange("bundle")}
              className={`flex items-center gap-3 rounded-xl border p-4 text-right transition ${
                isBundle
                  ? "border-brand-primary bg-brand-primary-soft"
                  : "border-border-neutral bg-surface"
              } ${isEditMode ? "cursor-not-allowed opacity-75" : ""}`}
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

          {isBundle ? (
            <BundleForm
              form={bundleForm}
              onChange={updateForm}
              games={games}
              activeGame={activeGame}
              onActiveGameChange={setActiveGame}
              onGameChange={updateGame}
              errors={errors}
              categories={categories}
              isEditMode={isEditMode}
            />
          ) : (
            <StrategyGameForm
              form={strategyForm}
              onChange={updateForm}
              images={strategyImages}
              onImagesChange={setStrategyImages}
              errors={errors}
              categories={categories}
              isEditMode={isEditMode}
            />
          )}
        </form>
      )}
    </Modal>
  );
}

export default AddProductModal;

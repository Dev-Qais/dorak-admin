import { useEffect, useState } from "react";
import { Package, Gamepad2 } from "lucide-react";
import StrategyGameForm from "./StrategyGameForm";
import BundleForm from "./BundleForm";
import { Button, Modal } from "../../../components/ui";
import {
  getApiErrorMessage,
  getMissingImagePaths,
  imageKey,
  logProductRequestError,
} from "../data/productErrors";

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

// لكل لعبة في الباقة حالة صورة مستقلة تماماً:
// imageFile: ملف جديد اختاره المستخدم، imagePreview: معاينته،
// existingImageUrl: الرابط القادم من الباك إند،
// imageRemoved: ضغط المستخدم على "حذف الصورة" صراحةً.
const createGame = () => ({
  name: "",
  singlePurchasePrice: "",
  videoUrl: "",
  description: "",
  guide: "",
  inventory: "",
  imageFile: null,
  imagePreview: "",
  existingImageUrl: "",
  imageRemoved: false,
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

  // هل لمس المستخدم صور المنتج الرئيسية؟ في التعديل لا نُعيد إرسال
  // المسارات المحفوظة إن لم يلمسها، تجنباً لرفض الباك إند لمسار ملف محذوف.
  const [mainImagesChanged, setMainImagesChanged] = useState(false);

  const [games, setGames] = useState(initialGames);
  const [activeGame, setActiveGame] = useState(0);
  const [errors, setErrors] = useState({});

  // يُصفَّر دائماً في finally حتى لا يبقى الزر على "جاري التحميل..."
  // عند انتهاء المهلة أو أي خطأ آخر.
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditMode = Boolean(initialData);
  const isBundle = productType === "bundle";
  const currentForm = isBundle ? bundleForm : strategyForm;
  const defaultCategoryId = categories[0]?.id || "";

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!isOpen) return;

    setErrors({});
    setActiveGame(0);
    setMainImagesChanged(false);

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

          // كل لعبة تحتفظ برابط صورتها الخاص فقط
          const existingImageUrl =
            game.imageUrl ||
            (Array.isArray(game.images)
              ? game.images.find((item) => typeof item === "string")
              : "") ||
            "";

          return {
            ...createGame(),
            ...game,
            imageFile: null,
            imagePreview: "",
            existingImageUrl,
            imageRemoved: false,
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

  const changeStrategyImages = (updater) => {
    setStrategyImages(updater);
    setMainImagesChanged(true);
  };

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

  // يُستخدم مع فهرس اللعبة الممرَّر من الواجهة، لا مع activeGame الحالي،
  // حتى لا تذهب الصورة إلى تبويب آخر إذا بدّل المستخدم التبويب أثناء الرفع.
  const patchGame = (index, patch) => {
    setGames((current) =>
      current.map((game, gameIndex) =>
        gameIndex === index ? { ...game, ...patch } : game,
      ),
    );

    if ("imageFile" in patch || "imageRemoved" in patch) {
      setErrors((current) => ({
        ...current,
        [`game-${index}-image`]: "",
      }));
    }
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

        const keepsExistingImage =
          !game.imageRemoved && Boolean(game.existingImageUrl);

        if (!game.imageFile && !keepsExistingImage) {
          nextErrors[`game-${index}-image`] = "صورة اللعبة مطلوبة";
        }
      });
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  // الباك إند يرفض الطلب كله إذا كان أحد مسارات /uploads لملف غير موجود.
  // هنا نحدد صاحب كل مسار ناقص: لعبة معيّنة أم صور المنتج الرئيسية.
  const handleMissingImages = (missingPaths) => {
    const missingKeys = new Set(missingPaths.map(imageKey));

    const affectedGames = games.reduce((indexes, game, index) => {
      if (!game.imageFile && missingKeys.has(imageKey(game.existingImageUrl))) {
        indexes.push(index);
      }

      return indexes;
    }, []);

    // نُفرِّغ صورة اللعبة المعنية فقط ليظهر لها مربع الرفع من جديد
    if (affectedGames.length > 0) {
      setGames((current) =>
        current.map((game, index) =>
          affectedGames.includes(index)
            ? {
                ...game,
                imageFile: null,
                imagePreview: "",
                existingImageUrl: "",
                imageRemoved: false,
              }
            : game,
        ),
      );

      setErrors((current) => {
        const next = { ...current };

        affectedGames.forEach((index) => {
          next[`game-${index}-image`] =
            "هذه الصورة غير موجودة على السيرفر، أعد رفعها";
        });

        return next;
      });

      setActiveGame(affectedGames[0]);
    }

    // وإن كان المسار الناقص في صور المنتج الرئيسية نحذفه من القائمة
    const currentMainImages = isBundle ? bundleImages : strategyImages;

    const staleMainImages = currentMainImages.filter(
      (item) => typeof item === "string" && missingKeys.has(imageKey(item)),
    );

    if (staleMainImages.length > 0) {
      const dropStale = (list) =>
        list.filter(
          (item) =>
            !(typeof item === "string" && missingKeys.has(imageKey(item))),
        );

      if (isBundle) {
        setBundleImages(dropStale);
      } else {
        setStrategyImages(dropStale);
      }

      setMainImagesChanged(true);
    }

    if (affectedGames.length > 0) {
      const names = affectedGames
        .map((index) => games[index].name?.trim() || `اللعبة ${index + 1}`)
        .join("، ");

      alert(
        `صور الألعاب التالية غير موجودة على السيرفر: ${names}. أعد رفع الصورة لكل لعبة منها ثم احفظ مرة أخرى.`,
      );

      return;
    }

    alert(
      "إحدى صور المنتج غير موجودة على السيرفر وقد أُزيلت من النموذج، أعد رفعها ثم احفظ مرة أخرى.",
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) return;

    // نرسل حقول اللعبة الصريحة فقط: المعاينة المحلية لا تُرسل أبداً،
    // وصورة كل لعبة تبقى في موضعها (ملف جديد أو الرابط المحفوظ).
    const preparedGames = games.map((game) => {
      const prepared = {
        name: game.name,
        description: game.description,
        singlePurchasePrice: game.singlePurchasePrice,
        videoUrl: game.videoUrl,
        guide: game.guide,
        inventory: game.inventory,
        images: [],
      };

      if (game.imageFile) {
        prepared.images = [game.imageFile];
      } else if (!game.imageRemoved && game.existingImageUrl) {
        prepared.imageUrl = game.existingImageUrl;
      }

      return prepared;
    });

    const payload = isBundle
      ? {
          type: "bundle",
          ...bundleForm,
          categoryId: bundleForm.category,
          images: bundleImages,
          imagesChanged: mainImagesChanged,
          games: preparedGames,
        }
      : {
          type: "strategy",
          ...strategyForm,
          categoryId: strategyForm.category,
          images: strategyImages,
          imagesChanged: mainImagesChanged,
        };

    if (!onSave) return;

    setIsSubmitting(true);

    try {
      await onSave(payload);
    } catch (error) {
      const missingPaths = getMissingImagePaths(error);

      if (missingPaths.length > 0) {
        logProductRequestError(error);
        handleMissingImages(missingPaths);
        return;
      }

      alert(getApiErrorMessage(error, "حدث خطأ أثناء حفظ بيانات المنتج"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (isSaving || isSubmitting) return;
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
          <Button
            variant="secondary"
            onClick={handleClose}
            disabled={isSaving || isSubmitting}
          >
            إلغاء
          </Button>

          <Button
            type="submit"
            form="add-product-form"
            loading={isSaving || isSubmitting}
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
              onPatchGame={patchGame}
              errors={errors}
              categories={categories}
              isEditMode={isEditMode}
            />
          ) : (
            <StrategyGameForm
              form={strategyForm}
              onChange={updateForm}
              images={strategyImages}
              onImagesChange={changeStrategyImages}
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

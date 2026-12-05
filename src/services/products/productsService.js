
import axiosInstance from "../api/axiosInstance";
import { uploadProductImages } from "./uploadProductImages";

const parseInventoryLines = (text) =>
  String(text || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

export const mapProductFromApi = (item) => {
  const isPackage = item.productType === "package";

  return {
    id: item.id,
    slug: item.slug,
    type: isPackage ? "bundle" : "strategy",
    name: item.name,
    category: item.category?.name || "غير مصنف",
    categoryId: item.categoryId || item.category?.id || "",
    description: item.description || "",
    cover: item.cover || item.images?.[0] || null,
    images: item.images || (item.cover ? [item.cover] : []),
    duration: item.playTime != null ? String(item.playTime) : "",
    players:
      item.playersMin != null && item.playersMax != null
        ? `${item.playersMin}-${item.playersMax}`
        : "",
    age: item.ageMin != null ? String(item.ageMin) : "",
    rentalPrice: Number(item.rentalPrice ?? 0),
    purchasePrice: Number(item.purchasePrice ?? 0),
    totalQuantity: Number(item.totalQuantity ?? 0),
    availableQuantity: Number(item.availableQuantity ?? 0),
    available: Boolean(item.available),
    isActive: item.isActive ?? true,
    videoUrl: item.rulesVideoUrl || "",
    guide: item.guideText || "",
    inventory: Array.isArray(item.componentsChecklist)
      ? item.componentsChecklist.join("\n")
      : "",
    games: (item.packageGames || item.games || []).map((g) => ({
      id: g.id,
      slot: g.slot,
      name: g.name,
      description: g.description || "",
      singlePurchasePrice: String(g.singlePurchasePrice ?? ""),
      image: null,
      imageUrl: g.imageUrl || null,
      images: g.imageUrl ? [g.imageUrl] : [],
      videoUrl: g.rulesVideoUrl || "",
      guide: g.guideText || "",
      inventory: Array.isArray(g.componentsChecklist)
        ? g.componentsChecklist.join("\n")
        : "",
    })),
  };
};

const resolveImagesList = async (items = []) => {
  const validItems = items.filter(Boolean);

  const newFiles = validItems.filter(
    (item) => typeof File !== "undefined" && item instanceof File,
  );

  const uploadedUrls =
    newFiles.length > 0 ? await uploadProductImages(newFiles) : [];

  let uploadIndex = 0;

  return validItems
    .map((item) => {
      if (typeof File !== "undefined" && item instanceof File) {
        const url = uploadedUrls[uploadIndex];
        uploadIndex += 1;
        return url;
      }

      if (typeof item === "string") {
        return item;
      }

      return null;
    })
    .filter(Boolean);
};

export const prepareProductBody = async (payload, isUpdate = false) => {
  const isBundle = payload.type === "bundle";

  const playerNumbers = String(payload.players || "2-4").match(/\d+/g) || [
    "2",
    "4",
  ];

  const playersMin = Math.min(50, Math.max(1, Number(playerNumbers[0]) || 1));

  const playersMax = Math.min(
    50,
    Math.max(
      playersMin,
      Number(playerNumbers[1] || playerNumbers[0]) || playersMin,
    ),
  );

  const ageMin = Math.min(
    21,
    Math.max(
      0,
      parseInt(String(payload.age ?? "6").replace(/\D/g, ""), 10) || 0,
    ),
  );

  const playTime = Math.min(
    600,
    Math.max(
      1,
      parseInt(String(payload.duration ?? "30").replace(/\D/g, ""), 10) || 30,
    ),
  );

  const body = {
    categoryId: payload.categoryId || payload.category,
    name: payload.name?.trim(),
    description: (payload.description || payload.name || "").trim(),
    ageMin,
    playersMin,
    playersMax,
    playTime,
    rentalPrice: Number(payload.rentalPrice),
    purchasePrice: Number(payload.purchasePrice),
    totalQuantity: Number(payload.totalQuantity),
  };

  if (!isUpdate) {
    body.productType = isBundle ? "package" : "strategy_game";
  }

  // صور المنتج الرئيسية
  const rawImages = Array.isArray(payload.images) ? payload.images : [];
  const resolvedImages = await resolveImagesList(rawImages);

  if (resolvedImages.length > 0 || isUpdate) {
    body.images = resolvedImages;
  }

  if (isBundle) {
    if (!Array.isArray(payload.games) || payload.games.length !== 3) {
      throw new Error("يجب أن تحتوي الباقة على ثلاث ألعاب بالضبط");
    }

    body.packageGames = await Promise.all(
      payload.games.map(async (game) => {
        const checklist = parseInventoryLines(game.inventory);

        const mappedGame = {
          name: game.name?.trim(),
          description: (game.description || game.name || "").trim(),
          singlePurchasePrice: Number(game.singlePurchasePrice || 0),
          componentsChecklist:
            checklist.length > 0 ? checklist : ["محتويات اللعبة الأساسية"],
        };

        // رفع صور اللعبة باستخدام دالة الرفع الموجودة.
        // الباك إند الحالي يقبل imageUrl واحداً فقط لكل لعبة.
        const gameImages = await resolveImagesList(
          Array.isArray(game.images) ? game.images : [],
        );

        if (gameImages.length > 0) {
          mappedGame.imageUrl = gameImages[0];
        } else if (game.imageUrl) {
          mappedGame.imageUrl = game.imageUrl;
        }

        if (game.videoUrl?.trim()) {
          mappedGame.rulesVideoUrl = game.videoUrl.trim();
        }

        if (game.guide?.trim()) {
          mappedGame.guideText = game.guide.trim();
        }

        return mappedGame;
      }),
    );
  } else {
    if (payload.videoUrl?.trim()) {
      body.rulesVideoUrl = payload.videoUrl.trim();
    }

    if (payload.guide?.trim()) {
      body.guideText = payload.guide.trim();
    }

    const checklist = parseInventoryLines(payload.inventory);

    if (checklist.length > 0) {
      body.componentsChecklist = checklist;
    }
  }

  return body;
};

export const getCategories = async () => {
  const { data } = await axiosInstance.get("/categories");
  return Array.isArray(data) ? data : data?.items || [];
};

export const getAdminProducts = async (params = {}) => {
  const queryParams = {
    page: params.page || 1,
    limit: params.limit || 5,
  };

  if (params.type && params.type !== "all") {
    queryParams.type = params.type === "bundle" ? "package" : "strategy_game";
  }

  if (params.q?.trim()) {
    queryParams.q = params.q.trim();
  }

  if (params.categoryId) {
    queryParams.categoryId = params.categoryId;
  }

  const { data } = await axiosInstance.get("/admin/products", {
    params: queryParams,
  });

  return {
    items: (data?.items || []).map(mapProductFromApi),
    total: data?.total ?? 0,
    page: data?.page ?? queryParams.page,
    limit: data?.limit ?? queryParams.limit,
    totalPages: data?.totalPages ?? 1,
  };
};

import axiosInstance from "../api/axiosInstance";

// تحويل بيانات المنتج القادمة من الباك إند إلى الشكل الذي يتوقعه الجدول والفورم
export const mapProductFromApi = (item) => {
  const isPackage = item.productType === "package";

  return {
    id: item.id,
    slug: item.slug,
    type: isPackage ? "bundle" : "strategy",
    name: item.name,
    category: item.category?.name || "غير مصنف",
    categoryId: item.categoryId || "",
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
    rulesVideoUrl: item.rulesVideoUrl || "",
    guideText: item.guideText || "",
    componentsChecklist: item.componentsChecklist || [],
    games: (item.games || []).map((g) => ({
      id: g.id,
      slot: g.slot,
      name: g.name,
      description: g.description || "",
      singlePurchasePrice: String(g.singlePurchasePrice ?? ""),
      imageUrl: g.imageUrl || null,
      rulesVideoUrl: g.rulesVideoUrl || "",
      guideText: g.guideText || "",
      componentsChecklist: g.componentsChecklist || [],
    })),
  };
};

// تحويل بيانات الفورم في الواجهة إلى صيغة ProductCreate / ProductUpdate في السواغر
export const mapProductToApi = (payload, isUpdate = false) => {
  const isBundle = payload.type === "bundle" || payload.productType === "package";

  const playerNumbers = String(payload.players || "2-4").match(/\d+/g) || ["2", "4"];
  const playersMin = Math.min(50, Math.max(1, Number(playerNumbers[0]) || 1));
  const playersMax = Math.min(
    50,
    Math.max(playersMin, Number(playerNumbers[1] || playerNumbers[0]) || playersMin),
  );

  const ageMin = Math.min(
    21,
    Math.max(0, parseInt(String(payload.age ?? "6").replace(/\D/g, ""), 10) || 0),
  );

  const playTime = Math.min(
    600,
    Math.max(1, parseInt(String(payload.duration ?? "30").replace(/\D/g, ""), 10) || 30),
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

  // productType مطلوب عند الإنشاء فقط وممنوع في PATCH
  if (!isUpdate) {
    body.productType = isBundle ? "package" : "strategy_game";
  }

  if (Array.isArray(payload.images)) {
    const validPaths = payload.images.filter(
      (img) => typeof img === "string" && img.startsWith("/uploads/"),
    );
    if (validPaths.length > 0 || isUpdate) {
      body.images = validPaths;
    }
  }

  if (isBundle && Array.isArray(payload.games)) {
    body.packageGames = payload.games.map((game) => {
      const mappedGame = {
        name: game.name?.trim(),
        description: (game.description || game.name || "").trim(),
        singlePurchasePrice: Number(game.singlePurchasePrice || 0),
        componentsChecklist:
          Array.isArray(game.componentsChecklist) && game.componentsChecklist.length > 0
            ? game.componentsChecklist
            : ["محتويات اللعبة الأساسية"],
      };

      if (game.imageUrl && game.imageUrl.startsWith("/uploads/")) {
        mappedGame.imageUrl = game.imageUrl;
      }
      if (game.rulesVideoUrl?.trim()) {
        mappedGame.rulesVideoUrl = game.rulesVideoUrl.trim();
      }
      if (game.guideText?.trim()) {
        mappedGame.guideText = game.guideText.trim();
      }

      return mappedGame;
    });
  } else if (!isBundle) {
    if (payload.rulesVideoUrl?.trim()) {
      body.rulesVideoUrl = payload.rulesVideoUrl.trim();
    }
    if (payload.guideText?.trim()) {
      body.guideText = payload.guideText.trim();
    }
    if (Array.isArray(payload.componentsChecklist) && payload.componentsChecklist.length > 0) {
      body.componentsChecklist = payload.componentsChecklist;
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
    limit: params.limit || 10,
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
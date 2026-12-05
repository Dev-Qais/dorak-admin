// قيم حالات الطلب كما وردت في ملف السواغر (UpdateOrderStatusDto)
export const ORDER_STATUSES = [
  "Pending_Contact",
  "Confirmed",
  "Out_for_Delivery",
  "Rental_Active",
  "Returned_Completed",
  "Purchased_Completed",
  "Cancelled",
];

export const ORDER_STATUS_LABELS = {
  Pending_Contact: "بانتظار التواصل",
  Confirmed: "مؤكد",
  Out_for_Delivery: "مع المندوب",
  Rental_Active: "إيجار نشط",
  Returned_Completed: "مكتمل - مُرجع",
  Purchased_Completed: "مكتمل - مُشترى",
  Cancelled: "ملغى",
};

// ربط كل حالة بلون شارة من شارات واجهة المشروع (Badge)
export const ORDER_STATUS_VARIANTS = {
  Pending_Contact: "warning",
  Confirmed: "info",
  Out_for_Delivery: "info",
  Rental_Active: "purple",
  Returned_Completed: "success",
  Purchased_Completed: "success",
  Cancelled: "danger",
};

// وصف قصير يظهر في نافذة تغيير الحالة لتوضيح معنى كل حالة للإدارة
export const ORDER_STATUS_HINTS = {
  Pending_Contact: "طلب جديد، لم يتم التواصل مع العميل بعد.",
  Confirmed: "تم التواصل مع العميل وتأكيد الطلب.",
  Out_for_Delivery: "الطلب مع مندوب التوصيل.",
  Rental_Active: "اللعبة بحوزة العميل وفترة الإيجار جارية.",
  Returned_Completed: "تم استرجاع اللعبة وإغلاق الطلب.",
  Purchased_Completed: "تم بيع اللعبة للعميل وإغلاق الطلب.",
  Cancelled: "تم إلغاء الطلب.",
};

// الحالات النهائية التي لا يُنصح بالتعديل عليها بعد الوصول إليها
export const FINAL_ORDER_STATUSES = [
  "Returned_Completed",
  "Purchased_Completed",
  "Cancelled",
];

export const ORDER_STATUS_OPTIONS = ORDER_STATUSES.map((status) => ({
  value: status,
  label: ORDER_STATUS_LABELS[status],
}));

export const ORDER_STATUS_FILTER_OPTIONS = [
  { value: "all", label: "كل الحالات" },
  ...ORDER_STATUS_OPTIONS,
];

export const ORDER_KIND_LABELS = {
  rent: "إيجار",
  buy: "شراء",
  buy_after_trial: "شراء بعد تجربة",
};

export const ORDER_KIND_VARIANTS = {
  rent: "info",
  buy: "purple",
  buy_after_trial: "primary",
};

export const ORDER_KIND_FILTER_OPTIONS = [
  { value: "all", label: "كل الأنواع" },
  { value: "rent", label: "إيجار" },
  { value: "buy", label: "شراء" },
  { value: "buy_after_trial", label: "شراء بعد تجربة" },
];

// قيم المحافظات كما يقبلها الباك إند مع تسمياتها العربية
export const ORDER_GOVERNORATE_LABELS = {
  Aleppo: "حلب",
  Damascus: "دمشق",
  Latakia: "اللاذقية",
  Homs: "حمص",
};

export const ORDER_GOVERNORATE_FILTER_OPTIONS = [
  { value: "all", label: "كل المحافظات" },
  { value: "Aleppo", label: "حلب" },
  { value: "Damascus", label: "دمشق" },
  { value: "Latakia", label: "اللاذقية" },
  { value: "Homs", label: "حمص" },
];

export function formatOrderPrice(price) {
  return `${Number(price ?? 0).toLocaleString("en-US")} ل.س`;
}

export function formatOrderDate(value) {
  if (!value) return "—";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("en-CA").replace(/-/g, "/");
}

// ===== منطق العمل: الانتقالات المسموحة بين حالات الطلب =====
// مسار الإيجار:  Pending_Contact → Confirmed → Out_for_Delivery → Rental_Active → Returned_Completed
// مسار الشراء:   Pending_Contact → Confirmed → Out_for_Delivery → Purchased_Completed
// الإلغاء مسموح فقط قبل بدء الإيجار أو إتمام الشراء
const CANCELLABLE_FROM = ["Pending_Contact", "Confirmed", "Out_for_Delivery"];

const RENT_TRANSITIONS = {
  Pending_Contact: ["Confirmed"],
  Confirmed: ["Out_for_Delivery"],
  Out_for_Delivery: ["Rental_Active"],
  Rental_Active: ["Returned_Completed"],
  Returned_Completed: [],
  Purchased_Completed: [],
  Cancelled: [],
};

const BUY_TRANSITIONS = {
  Pending_Contact: ["Confirmed"],
  Confirmed: ["Out_for_Delivery"],
  Out_for_Delivery: ["Purchased_Completed"],
  Rental_Active: [],
  Returned_Completed: [],
  Purchased_Completed: [],
  Cancelled: [],
};

// طلبات شراء ما بعد التجربة تسلك مسار الشراء نفسه
function getTransitionsMap(kind) {
  return kind === "rent" ? RENT_TRANSITIONS : BUY_TRANSITIONS;
}

export function getAllowedNextStatuses(currentStatus, kind) {
  const next = [...(getTransitionsMap(kind)[currentStatus] ?? [])];

  if (CANCELLABLE_FROM.includes(currentStatus)) {
    next.push("Cancelled");
  }

  return next;
}

// مسار الحالات كاملاً لعرضه كخط زمني في الصفحة
export function getStatusFlow(kind) {
  return kind === "rent"
    ? [
        "Pending_Contact",
        "Confirmed",
        "Out_for_Delivery",
        "Rental_Active",
        "Returned_Completed",
      ]
    : ["Pending_Contact", "Confirmed", "Out_for_Delivery", "Purchased_Completed"];
}

// أثر كل حالة على المخزون، يظهر كتنبيه للإدارة قبل الحفظ
export const ORDER_STATUS_STOCK_EFFECTS = {
  Returned_Completed:
    "سيتم إرجاع نسخة واحدة إلى المخزون المتاح (مرة واحدة فقط لكل طلب).",
  Cancelled:
    "سيتم إرجاع نسخة واحدة إلى المخزون المتاح (مرة واحدة فقط لكل طلب).",
  Purchased_Completed:
    "في طلبات الشراء المباشر سيتم إنقاص الكمية الإجمالية للمنتج بمقدار 1.",
};

export function getStockEffect(status, kind) {
  // طلبات شراء ما بعد التجربة لا تُنقص المخزون ولا تُعيده
  if (kind === "buy_after_trial") {
    return "طلبات شراء ما بعد التجربة لا تؤثر على المخزون.";
  }

  return ORDER_STATUS_STOCK_EFFECTS[status] ?? "";
}

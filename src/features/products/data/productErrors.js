const asMessageList = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  if (typeof value === "object") return Object.values(value);
  return [value];
};

// تسجيل استجابة الباك إند كاملة لتشخيص سبب الرفض
export const logProductRequestError = (error) => {
  console.error("فشل طلب المنتج:", {
    status: error?.response?.status,
    method: error?.config?.method,
    url: error?.config?.url,
    durationMs: error?.config?.metadata?.durationMs,
    timeoutMs: error?.config?.timeout,
    requestBody: error?.config?.data,
    responseData: error?.response?.data,
    message: error?.message,
  });
};

// يستخرج أدق رسالة خطأ متاحة: تفاصيل التحقق من الباك إند، ثم رسالته،
// ثم رسالة الخطأ المحلية (تحقق النموذج أو انقطاع الشبكة)، ثم الرسالة الاحتياطية.
// انتهاء المهلة لا يأتي معه أي رد من السيرفر، فنعطيه رسالة مفهومة
const TIMEOUT_MESSAGE =
  "انتهت مهلة الاتصال بالسيرفر، تأكد من سرعة الإنترنت وحاول مرة أخرى";

export const isTimeoutError = (error) =>
  error?.code === "ECONNABORTED" ||
  error?.code === "ETIMEDOUT" ||
  (typeof error?.message === "string" && error.message.includes("timeout of"));

export const getApiErrorMessage = (error, fallback) => {
  const responseData = error?.response?.data;

  // NestJS يرسل تفاصيل التحقق في details أو في message كمصفوفة
  const detailMessages = [
    ...asMessageList(responseData?.details),
    ...asMessageList(responseData?.message),
  ]
    .flatMap((detail) =>
      Array.isArray(detail?.messages) ? detail.messages : [detail?.message ?? detail],
    )
    .map((message) => (typeof message === "string" ? message : message?.message))
    .filter((message) => typeof message === "string" && message.trim());

  logProductRequestError(error);


  if (isTimeoutError(error)) {
    return TIMEOUT_MESSAGE;
  }

  const uniqueMessages = [...new Set(detailMessages)];

  return (
    uniqueMessages.join("\n") ||
    (typeof responseData?.error === "string" ? responseData.error : "") ||
    error?.message ||
    fallback
  );
};

// الباك إند يرد بـ code: "image_not_found" و details.missing تحتوي المسارات
// التي لم يجد لها ملفاً، مثل "/uploads/d91ac570-....png"
export const getMissingImagePaths = (error) => {
  const responseData = error?.response?.data;

  if (responseData?.code !== "image_not_found") return [];

  const missing = responseData?.details?.missing;

  return (Array.isArray(missing) ? missing : [missing])
    .filter((path) => typeof path === "string" && path.trim())
    .map((path) => path.trim());
};

// مفتاح مقارنة لا يتأثر باختلاف الدومين أو معاملات الاستعلام:
// اسم الملف الأخير في المسار
export const imageKey = (value) => {
  if (typeof value !== "string") return "";

  const withoutQuery = value.split("?")[0].split("#")[0];
  const segments = withoutQuery.split("/").filter(Boolean);

  return (segments[segments.length - 1] || "").toLowerCase();
};

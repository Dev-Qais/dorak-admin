import axiosInstance, { LONG_REQUEST_TIMEOUT } from "../api/axiosInstance";

// الباك إند قد يرجع مصفوفة مباشرة أو كائناً يحتوي المصفوفة
const extractUrls = (data) => {
  const list = Array.isArray(data)
    ? data
    : Array.isArray(data?.items)
      ? data.items
      : Array.isArray(data?.files)
        ? data.files
        : Array.isArray(data?.urls)
          ? data.urls
          : [];

  return list
    .map((item) => (typeof item === "string" ? item : item?.url || item?.path))
    .filter((url) => typeof url === "string" && url.trim());
};

export const uploadProductImages = async (files) => {
  const fileList = Array.from(files || []).filter((f) => f instanceof File);
  if (fileList.length === 0) return [];

  const formData = new FormData();
  fileList.forEach((file) => {
    formData.append("files", file);
  });

  const { data } = await axiosInstance.post("/admin/uploads/images", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
    timeout: LONG_REQUEST_TIMEOUT,
  });

  const urls = extractUrls(data);

  // الفشل الصامت هنا كان يُرسل المنتج بدون صورة، فنوقفه برسالة واضحة
  if (urls.length < fileList.length) {
    console.error("استجابة غير متوقعة من رفع الصور:", data);

    throw new Error("تعذر رفع الصور، أعد المحاولة");
  }

  return urls;
};

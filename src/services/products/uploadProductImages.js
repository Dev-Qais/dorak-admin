import axiosInstance from "../api/axiosInstance";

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
  });

  return (data || []).map((item) => item.url);
};
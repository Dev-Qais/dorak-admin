import axiosInstance from "./api/axiosInstance";

export async function getDashboardStats() {
  const { data } = await axiosInstance.get("/admin/stats");
  return data;
}

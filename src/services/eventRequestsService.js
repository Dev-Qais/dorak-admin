import axiosInstance from "./api/axiosInstance";

export const getAdminEventRequests = async (params) => {
  const { data } = await axiosInstance.get("/admin/event-requests", {
    params,
  });

  return data;
};


import axiosInstance from "./api/axiosInstance";

// Get all event requests
export const getAdminEventRequests = async (params) => {
  const { data } = await axiosInstance.get("/admin/event-requests", {
    params,
  });

  return data;
};

// Get one event request
export const getAdminEventRequestById = async (id) => {
  const { data } = await axiosInstance.get(
    `/admin/event-requests/${id}`
  );

  return data;
};

// Update event request
export const updateAdminEventRequest = async (id, payload) => {
  const { data } = await axiosInstance.patch(
    `/admin/event-requests/${id}`,
    payload
  );

  return data;
};

// Delete event request
export const deleteAdminEventRequest = async (id) => {
  await axiosInstance.delete(`/admin/event-requests/${id}`);
};

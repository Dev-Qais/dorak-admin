
import axiosInstance from "../api/axiosInstance";

const markAsRead = async (id) => {
  const { data } = await axiosInstance.patch(
    `/notifications/${encodeURIComponent(id)}/read`,
  );

  return data;
};

export default markAsRead;

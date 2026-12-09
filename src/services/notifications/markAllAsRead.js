
import axiosInstance from "../api/axiosInstance";

const markAllAsRead = async () => {
  const { data } = await axiosInstance.patch(
    "/notifications/read-all",
  );

  return data;
};

export default markAllAsRead;

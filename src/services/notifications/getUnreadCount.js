
import axiosInstance from "../api/axiosInstance";

const getUnreadCount = async () => {
  const { data } = await axiosInstance.get(
    "/notifications/unread-count",
  );

  return data;
};

export default getUnreadCount;

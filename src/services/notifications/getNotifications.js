
import axiosInstance from "../api/axiosInstance";

const getNotifications = async ({
  page = 1,
  limit = 5,
  unread,
} = {}) => {
  const { data } = await axiosInstance.get("/notifications", {
    params: {
      page,
      limit,
      ...(unread !== undefined ? { unread } : {}),
    },
  });

  return data;
};

export default getNotifications;

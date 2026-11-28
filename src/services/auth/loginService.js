import axiosInstance from "../api/axiosInstance";

export const loginAdmin = async (credentials) => {
  const { data } = await axiosInstance.post("/admin/auth/login", credentials);

  return data;
};

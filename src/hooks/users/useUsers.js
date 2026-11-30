import { useQuery } from "@tanstack/react-query";
import { getAdminUsers } from "../../services/users/usersService";

export const useUsers = (filters) => {
  return useQuery({
    queryKey: ["admin-users", filters],
    queryFn: () => getAdminUsers(filters),
  });
};
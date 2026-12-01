import { useQuery } from "@tanstack/react-query";
import { getAdminCategories } from "../../services/categories/categoriesService";

const useCategories = (params = {}) => {
  return useQuery({
    queryKey: ["admin-categories", params],
    queryFn: () => getAdminCategories(params),
  });
};

export default useCategories;

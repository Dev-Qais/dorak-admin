import { useMutation } from "@tanstack/react-query";

import { loginAdmin } from "../../services/auth/loginService";
import useAuthStore from "../../features/auth/store/authStore";

function useAdminLogin() {
  const login = useAuthStore((state) => state.login);

  return useMutation({
    mutationFn: loginAdmin,

    onSuccess: (data) => {
      login(data);
    },
  });
}

export default useAdminLogin;

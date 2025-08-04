import { useMutation, useQueryClient } from "@tanstack/react-query";
import { login } from "../../services/AuthApi";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { mutate: Login, isPending: isLoading } = useMutation({
    mutationFn: ({ email, password }) => login({ email, password }),
    onSuccess: (user) => {
      queryClient.setQueriesData(["user"], user);
      toast.success("Successfully Logged in"), navigate("/");
    },
    onError: (err) => toast.error(err.message),
  });
  return {
    Login,
    isLoading,
  };
}

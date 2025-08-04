import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SignUp } from "../../services/AuthApi";
import { toast } from "sonner";

export default function useSignup() {
  const queryClient = useQueryClient();
  const { mutate: signup, isPending: isLoading } = useMutation({
    mutationFn: SignUp,
    onSuccess: () => {
      queryClient.invalidateQueries(["user"]);
      toast.success("account successfully created");
    },
    onError: (err) => toast.error(err.message),
  });
  return {
    signup,
    isLoading,
  };
}

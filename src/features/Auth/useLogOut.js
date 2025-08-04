import { useMutation, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { Loguot } from "../../services/AuthApi";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export default function useLogOut() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { mutate: logout, isPending: isLoading } = useMutation({
    mutationFn: Loguot,
    onSuccess: () => {
      toast.success("Successfully Logged out");
      queryClient.setQueryData(["user"], null);
      navigate("/");
    },
    onError: (err) => toast.error(err.message),
  });
  return {
    logout,
    isLoading,
  };
}

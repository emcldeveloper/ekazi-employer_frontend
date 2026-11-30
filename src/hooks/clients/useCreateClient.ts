import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/services/clients.service";

export const useCreateClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createClient,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["clients"],
      });
    },
  });
};

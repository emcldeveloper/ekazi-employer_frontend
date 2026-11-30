import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateClient } from "@/services/clients.service";

export const useUpdateClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateClient,

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["clients"],
      });
      queryClient.invalidateQueries({
        queryKey: ["client-details", variables.id],
      });
    },
  });
};

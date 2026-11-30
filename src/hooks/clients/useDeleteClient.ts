import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteClient } from "@/services/clients.service";

export const useDeleteClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteClient,

    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({
        queryKey: ["clients"],
      });
      queryClient.removeQueries({
        queryKey: ["client-details", id],
      });
    },
  });
};

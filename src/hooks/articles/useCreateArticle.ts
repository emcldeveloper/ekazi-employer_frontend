import { createArticle } from "@/services/articles.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useCreateArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createArticle,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["articles"],
      });
    },
  });
};

import { deleteArticle } from "@/services/articles.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useDeleteArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteArticle,
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({
        queryKey: ["articles"],
      });
      queryClient.removeQueries({
        queryKey: ["article-details", id],
      });
    },
  });
};

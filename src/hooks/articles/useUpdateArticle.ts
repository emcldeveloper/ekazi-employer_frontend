import type { ArticlePayload } from "@/@types/articles";
import { updateArticle } from "@/services/articles.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useUpdateArticle = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: number;
      payload: Partial<ArticlePayload>;
    }) => updateArticle(id, payload),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({
        queryKey: ["articles"],
      });
      // Drop the cached copy so the edit form never reopens with old values
      queryClient.removeQueries({
        queryKey: ["article-details", id],
      });
    },
  });
};

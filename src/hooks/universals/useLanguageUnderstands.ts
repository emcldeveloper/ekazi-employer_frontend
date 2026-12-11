import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createLanguageUnderstand,
  deleteLanguageUnderstand,
  getLanguageUnderstands,
  getLanguageUnderstand,
  updateLanguageUnderstand,
} from "@/services/universals/language-understands.service";

export const useLanguageUnderstands = () => {
  return useQuery({
    queryKey: ["language-understands"],
    queryFn: getLanguageUnderstands,
  });
};

export const useLanguageUnderstand = (id: number) => {
  return useQuery({
    queryKey: ["language-understand", id],
    queryFn: () => getLanguageUnderstand(id),
    enabled: !!id,
  });
};

export const useCreateLanguageUnderstand = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createLanguageUnderstand,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["language-understands"],
      });
    },
  });
};

export const useUpdateLanguageUnderstand = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateLanguageUnderstand,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["language-understands"],
      });
      queryClient.invalidateQueries({
        queryKey: ["language-understand"],
      });
    },
  });
};

export const useDeleteLanguageUnderstand = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteLanguageUnderstand,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["language-understands"],
      });
    },
  });
};

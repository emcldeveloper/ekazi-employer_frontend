import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createLanguageRead,
  deleteLanguageRead,
  getLanguageReads,
  getLanguageRead,
  updateLanguageRead,
} from "@/services/universals/language-reads.service";

export const useLanguageReads = () => {
  return useQuery({
    queryKey: ["language-reads"],
    queryFn: getLanguageReads,
  });
};

export const useLanguageRead = (id: number) => {
  return useQuery({
    queryKey: ["language-read", id],
    queryFn: () => getLanguageRead(id),
    enabled: !!id,
  });
};

export const useCreateLanguageRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createLanguageRead,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["language-reads"],
      });
    },
  });
};

export const useUpdateLanguageRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateLanguageRead,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["language-reads"],
      });
      queryClient.invalidateQueries({
        queryKey: ["language-read"],
      });
    },
  });
};

export const useDeleteLanguageRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteLanguageRead,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["language-reads"],
      });
    },
  });
};

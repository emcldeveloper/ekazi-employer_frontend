import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createLanguageWrite,
  deleteLanguageWrite,
  getLanguageWrites,
  getLanguageWrite,
  updateLanguageWrite,
} from "@/services/universals/language-writes.service";

export const useLanguageWrites = () => {
  return useQuery({
    queryKey: ["language-writes"],
    queryFn: getLanguageWrites,
  });
};

export const useLanguageWrite = (id: number) => {
  return useQuery({
    queryKey: ["language-write", id],
    queryFn: () => getLanguageWrite(id),
    enabled: !!id,
  });
};

export const useCreateLanguageWrite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createLanguageWrite,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["language-writes"],
      });
    },
  });
};

export const useUpdateLanguageWrite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateLanguageWrite,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["language-writes"],
      });
      queryClient.invalidateQueries({
        queryKey: ["language-write"],
      });
    },
  });
};

export const useDeleteLanguageWrite = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteLanguageWrite,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["language-writes"],
      });
    },
  });
};

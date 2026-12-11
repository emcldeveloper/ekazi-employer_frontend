import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createLanguage,
  deleteLanguage,
  getLanguages,
  getLanguage,
  updateLanguage,
} from "@/services/universals/languages.service";

export const useLanguages = ({ search = "", page = 1, limit = 25 } = {}) => {
  return useQuery({
    queryKey: ["languages", search, page, limit],
    queryFn: () => getLanguages(search, page, limit),
  });
};

export const useLanguage = (id: number) => {
  return useQuery({
    queryKey: ["language", id],
    queryFn: () => getLanguage(id),
    enabled: !!id,
  });
};

export const useCreateLanguage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createLanguage,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["languages"],
      });
    },
  });
};

export const useUpdateLanguage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateLanguage,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["languages"],
      });
      queryClient.invalidateQueries({
        queryKey: ["language"],
      });
    },
  });
};

export const useDeleteLanguage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteLanguage,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["languages"],
      });
    },
  });
};

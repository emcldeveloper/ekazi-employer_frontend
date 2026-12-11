import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createMetaKeyword,
  deleteMetaKeyword,
  getMetaKeywords,
  getMetaKeyword,
  updateMetaKeyword,
} from "@/services/universals/meta-keywords.service";

export const useMetaKeywords = ({ search = "", page = 1, limit = 50 } = {}) => {
  return useQuery({
    queryKey: ["meta-keywords", search, page, limit],
    queryFn: () => getMetaKeywords(search, page, limit),
  });
};

export const useMetaKeyword = (id: number) => {
  return useQuery({
    queryKey: ["meta-keyword", id],
    queryFn: () => getMetaKeyword(id),
    enabled: !!id,
  });
};

export const useCreateMetaKeyword = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createMetaKeyword,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["meta-keywords"],
      });
    },
  });
};

export const useUpdateMetaKeyword = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateMetaKeyword,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["meta-keywords"],
      });
      queryClient.invalidateQueries({
        queryKey: ["meta-keyword"],
      });
    },
  });
};

export const useDeleteMetaKeyword = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteMetaKeyword,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["meta-keywords"],
      });
    },
  });
};

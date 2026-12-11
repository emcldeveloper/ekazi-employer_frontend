import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createKnowledge,
  deleteKnowledge,
  getKnowledges,
  getKnowledge,
  updateKnowledge,
} from "@/services/universals/knowledges.service";

export const useKnowledges = ({ search = "", page = 1, limit = 50 } = {}) => {
  return useQuery({
    queryKey: ["knowledges", search, page, limit],
    queryFn: () => getKnowledges(search, page, limit),
  });
};

export const useKnowledge = (id: number) => {
  return useQuery({
    queryKey: ["knowledge", id],
    queryFn: () => getKnowledge(id),
    enabled: !!id,
  });
};

export const useCreateKnowledge = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createKnowledge,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["knowledges"],
      });
    },
  });
};

export const useUpdateKnowledge = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateKnowledge,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["knowledges"],
      });
      queryClient.invalidateQueries({
        queryKey: ["knowledge"],
      });
    },
  });
};

export const useDeleteKnowledge = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteKnowledge,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["knowledges"],
      });
    },
  });
};

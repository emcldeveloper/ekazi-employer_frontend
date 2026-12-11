import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createTool,
  deleteTool,
  getTools,
  getTool,
  updateTool,
} from "@/services/universals/tools.service";

export const useTools = ({ search = "", page = 1, limit = 25 } = {}) => {
  return useQuery({
    queryKey: ["tools", search, page, limit],
    queryFn: () => getTools(search, page, limit),
  });
};

export const useTool = (id: number) => {
  return useQuery({
    queryKey: ["tool", id],
    queryFn: () => getTool(id),
    enabled: !!id,
  });
};

export const useCreateTool = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTool,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tools"],
      });
    },
  });
};

export const useUpdateTool = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTool,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tools"],
      });
      queryClient.invalidateQueries({
        queryKey: ["tool"],
      });
    },
  });
};

export const useDeleteTool = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTool,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tools"],
      });
    },
  });
};

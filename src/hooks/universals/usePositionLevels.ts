import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createPositionLevel,
  deletePositionLevel,
  getPositionLevels,
  getPositionLevel,
  updatePositionLevel,
} from "@/services/universals/position-levels.service";

export const usePositionLevels = () => {
  return useQuery({
    queryKey: ["position-levels"],
    queryFn: getPositionLevels,
  });
};

export const usePositionLevel = (id: number) => {
  return useQuery({
    queryKey: ["position-level", id],
    queryFn: () => getPositionLevel(id),
    enabled: !!id,
  });
};

export const useCreatePositionLevel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPositionLevel,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["position-levels"],
      });
    },
  });
};

export const useUpdatePositionLevel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updatePositionLevel,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["position-levels"],
      });
      queryClient.invalidateQueries({
        queryKey: ["position-level"],
      });
    },
  });
};

export const useDeletePositionLevel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePositionLevel,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["position-levels"],
      });
    },
  });
};

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createRegion,
  deleteRegion,
  getRegions,
  getRegion,
  updateRegion,
} from "@/services/universals/regions.service";

export const useRegions = ({ search = "", page = 1, limit = 25 } = {}) => {
  return useQuery({
    queryKey: ["regions", search, page, limit],
    queryFn: () => getRegions(search, page, limit),
  });
};

export const useRegion = (id: number) => {
  return useQuery({
    queryKey: ["region", id],
    queryFn: () => getRegion(id),
    enabled: !!id,
  });
};

export const useCreateRegion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createRegion,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["regions"],
      });
    },
  });
};

export const useUpdateRegion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateRegion,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["regions"],
      });
      queryClient.invalidateQueries({
        queryKey: ["region"],
      });
    },
  });
};

export const useDeleteRegion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteRegion,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["regions"],
      });
    },
  });
};

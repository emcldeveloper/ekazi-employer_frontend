import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createSoftware,
  deleteSoftware,
  getSoftwares,
  getSoftware,
  updateSoftware,
} from "@/services/universals/softwares.service";

export const useSoftwares = ({ search = "", page = 1, limit = 25 } = {}) => {
  return useQuery({
    queryKey: ["softwares", search, page, limit],
    queryFn: () => getSoftwares(search, page, limit),
  });
};

export const useSoftware = (id: number) => {
  return useQuery({
    queryKey: ["software", id],
    queryFn: () => getSoftware(id),
    enabled: !!id,
  });
};

export const useCreateSoftware = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSoftware,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["softwares"],
      });
    },
  });
};

export const useUpdateSoftware = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateSoftware,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["softwares"],
      });
      queryClient.invalidateQueries({
        queryKey: ["software"],
      });
    },
  });
};

export const useDeleteSoftware = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSoftware,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["softwares"],
      });
    },
  });
};

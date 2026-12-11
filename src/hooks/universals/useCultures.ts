import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createCulture,
  deleteCulture,
  getCultures,
  getCulture,
  updateCulture,
} from "@/services/universals/cultures.service";

export const useCultures = ({ search = "", page = 1, limit = 50 } = {}) => {
  return useQuery({
    queryKey: ["cultures", search, page, limit],
    queryFn: () => getCultures(search, page, limit),
  });
};

export const useCulture = (id: number) => {
  return useQuery({
    queryKey: ["culture", id],
    queryFn: () => getCulture(id),
    enabled: !!id,
  });
};

export const useCreateCulture = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCulture,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cultures"],
      });
    },
  });
};

export const useUpdateCulture = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCulture,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cultures"],
      });
      queryClient.invalidateQueries({
        queryKey: ["culture"],
      });
    },
  });
};

export const useDeleteCulture = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCulture,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["cultures"],
      });
    },
  });
};

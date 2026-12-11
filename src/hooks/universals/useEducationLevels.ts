import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createEducationLevel,
  deleteEducationLevel,
  getEducationLevels,
  getEducationLevel,
  updateEducationLevel,
} from "@/services/universals/education-levels.service";

export const useEducationLevels = ({ search = "", page = 1, limit = 25 } = {}) => {
  return useQuery({
    queryKey: ["education-levels", search, page, limit],
    queryFn: () => getEducationLevels(search, page, limit),
  });
};

export const useEducationLevel = (id: number) => {
  return useQuery({
    queryKey: ["education-level", id],
    queryFn: () => getEducationLevel(id),
    enabled: !!id,
  });
};

export const useCreateEducationLevel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createEducationLevel,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["education-levels"],
      });
    },
  });
};

export const useUpdateEducationLevel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateEducationLevel,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["education-levels"],
      });
      queryClient.invalidateQueries({
        queryKey: ["education-level"],
      });
    },
  });
};

export const useDeleteEducationLevel = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteEducationLevel,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["education-levels"],
      });
    },
  });
};

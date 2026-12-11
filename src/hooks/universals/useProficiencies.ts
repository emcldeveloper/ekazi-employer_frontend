import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createProficiency,
  deleteProficiency,
  getProficiencies,
  getProficiency,
  updateProficiency,
} from "@/services/universals/proficiencies.service";

export const useProficiencies = ({ search = "", page = 1, limit = 50 } = {}) => {
  return useQuery({
    queryKey: ["proficiencies", search, page, limit],
    queryFn: () => getProficiencies(search, page, limit),
  });
};

export const useProficiency = (id: number) => {
  return useQuery({
    queryKey: ["proficiency", id],
    queryFn: () => getProficiency(id),
    enabled: !!id,
  });
};

export const useCreateProficiency = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProficiency,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["proficiencies"],
      });
    },
  });
};

export const useUpdateProficiency = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProficiency,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["proficiencies"],
      });
      queryClient.invalidateQueries({
        queryKey: ["proficiency"],
      });
    },
  });
};

export const useDeleteProficiency = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteProficiency,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["proficiencies"],
      });
    },
  });
};

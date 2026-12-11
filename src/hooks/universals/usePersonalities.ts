import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createPersonality,
  deletePersonality,
  getPersonalities,
  getPersonality,
  updatePersonality,
} from "@/services/universals/personalities.service";

export const usePersonalities = ({ search = "", page = 1, limit = 50 } = {}) => {
  return useQuery({
    queryKey: ["personalities", search, page, limit],
    queryFn: () => getPersonalities(search, page, limit),
  });
};

export const usePersonality = (id: number) => {
  return useQuery({
    queryKey: ["personality", id],
    queryFn: () => getPersonality(id),
    enabled: !!id,
  });
};

export const useCreatePersonality = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPersonality,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["personalities"],
      });
    },
  });
};

export const useUpdatePersonality = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updatePersonality,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["personalities"],
      });
      queryClient.invalidateQueries({
        queryKey: ["personality"],
      });
    },
  });
};

export const useDeletePersonality = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePersonality,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["personalities"],
      });
    },
  });
};

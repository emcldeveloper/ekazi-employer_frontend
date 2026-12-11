import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createGender,
  deleteGender,
  getGenders,
  getGender,
  updateGender,
} from "@/services/universals/genders.service";

export const useGenders = () => {
  return useQuery({
    queryKey: ["genders"],
    queryFn: getGenders,
  });
};

export const useGender = (id: number) => {
  return useQuery({
    queryKey: ["gender", id],
    queryFn: () => getGender(id),
    enabled: !!id,
  });
};

export const useCreateGender = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createGender,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["genders"],
      });
    },
  });
};

export const useUpdateGender = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateGender,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["genders"],
      });
      queryClient.invalidateQueries({
        queryKey: ["gender"],
      });
    },
  });
};

export const useDeleteGender = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteGender,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["genders"],
      });
    },
  });
};

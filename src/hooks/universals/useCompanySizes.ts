import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createCompanySize,
  deleteCompanySize,
  getCompanySizes,
  getCompanySize,
  updateCompanySize,
} from "@/services/universals/company-sizes.service";

export const useCompanySizes = () => {
  return useQuery({
    queryKey: ["company-sizes"],
    queryFn: getCompanySizes,
  });
};

export const useCompanySize = (id: number) => {
  return useQuery({
    queryKey: ["company-size", id],
    queryFn: () => getCompanySize(id),
    enabled: !!id,
  });
};

export const useCreateCompanySize = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCompanySize,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["company-sizes"],
      });
    },
  });
};

export const useUpdateCompanySize = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCompanySize,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["company-sizes"],
      });
      queryClient.invalidateQueries({
        queryKey: ["company-size"],
      });
    },
  });
};

export const useDeleteCompanySize = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCompanySize,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["company-sizes"],
      });
    },
  });
};

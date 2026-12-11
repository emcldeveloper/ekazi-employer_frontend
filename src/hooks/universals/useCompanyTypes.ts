import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createCompanyType,
  deleteCompanyType,
  getCompanyTypes,
  getCompanyType,
  updateCompanyType,
} from "@/services/universals/company-types.service";

export const useCompanyTypes = () => {
  return useQuery({
    queryKey: ["company-types"],
    queryFn: getCompanyTypes,
  });
};

export const useCompanyType = (id: number) => {
  return useQuery({
    queryKey: ["company-type", id],
    queryFn: () => getCompanyType(id),
    enabled: !!id,
  });
};

export const useCreateCompanyType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCompanyType,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["company-types"],
      });
    },
  });
};

export const useUpdateCompanyType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCompanyType,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["company-types"],
      });
      queryClient.invalidateQueries({
        queryKey: ["company-type"],
      });
    },
  });
};

export const useDeleteCompanyType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCompanyType,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["company-types"],
      });
    },
  });
};

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createIndustry,
  deleteIndustry,
  getIndustries,
  getIndustry,
  updateIndustry,
} from "@/services/universals/industries.service";

export const useIndustries = ({ search = "", page = 1, limit = 25 } = {}) => {
  return useQuery({
    queryKey: ["industries", search, page, limit],
    queryFn: () => getIndustries(search, page, limit),
  });
};

export const useIndustry = (id: number) => {
  return useQuery({
    queryKey: ["industry", id],
    queryFn: () => getIndustry(id),
    enabled: !!id,
  });
};

export const useCreateIndustry = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createIndustry,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["industries"],
      });
    },
  });
};

export const useUpdateIndustry = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateIndustry,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["industries"],
      });
      queryClient.invalidateQueries({
        queryKey: ["industry"],
      });
    },
  });
};

export const useDeleteIndustry = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteIndustry,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["industries"],
      });
    },
  });
};

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createSalaryRange,
  deleteSalaryRange,
  getSalaryRanges,
  getSalaryRange,
  updateSalaryRange,
} from "@/services/universals/salary-ranges.service";

export const useSalaryRanges = ({ search = "", page = 1, limit = 25 } = {}) => {
  return useQuery({
    queryKey: ["salary-ranges", search, page, limit],
    queryFn: () => getSalaryRanges(search, page, limit),
  });
};

export const useSalaryRange = (id: number) => {
  return useQuery({
    queryKey: ["salary-range", id],
    queryFn: () => getSalaryRange(id),
    enabled: !!id,
  });
};

export const useCreateSalaryRange = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createSalaryRange,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["salary-ranges"],
      });
    },
  });
};

export const useUpdateSalaryRange = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateSalaryRange,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["salary-ranges"],
      });
      queryClient.invalidateQueries({
        queryKey: ["salary-range"],
      });
    },
  });
};

export const useDeleteSalaryRange = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteSalaryRange,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["salary-ranges"],
      });
    },
  });
};

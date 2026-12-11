import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createJobType,
  deleteJobType,
  getJobTypes,
  getJobType,
  updateJobType,
} from "@/services/universals/job-types.service";

export const useJobTypes = ({ search = "", page = 1, limit = 25 } = {}) => {
  return useQuery({
    queryKey: ["job-types", search, page, limit],
    queryFn: () => getJobTypes(search, page, limit),
  });
};

export const useJobType = (id: number) => {
  return useQuery({
    queryKey: ["job-type", id],
    queryFn: () => getJobType(id),
    enabled: !!id,
  });
};

export const useCreateJobType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createJobType,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["job-types"],
      });
    },
  });
};

export const useUpdateJobType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateJobType,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["job-types"],
      });
      queryClient.invalidateQueries({
        queryKey: ["job-type"],
      });
    },
  });
};

export const useDeleteJobType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteJobType,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["job-types"],
      });
    },
  });
};

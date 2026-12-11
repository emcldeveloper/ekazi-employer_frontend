import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createInterviewType,
  deleteInterviewType,
  getInterviewTypes,
  getInterviewType,
  updateInterviewType,
} from "@/services/universals/interview-types.service";

export const useInterviewTypes = () => {
  return useQuery({
    queryKey: ["interview-types"],
    queryFn: getInterviewTypes,
  });
};

export const useInterviewType = (id: number) => {
  return useQuery({
    queryKey: ["interview-type", id],
    queryFn: () => getInterviewType(id),
    enabled: !!id,
  });
};

export const useCreateInterviewType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createInterviewType,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["interview-types"],
      });
    },
  });
};

export const useUpdateInterviewType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateInterviewType,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["interview-types"],
      });
      queryClient.invalidateQueries({
        queryKey: ["interview-type"],
      });
    },
  });
};

export const useDeleteInterviewType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteInterviewType,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["interview-types"],
      });
    },
  });
};

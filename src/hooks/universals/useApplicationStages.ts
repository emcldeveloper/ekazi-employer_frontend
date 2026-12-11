import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createApplicationStage,
  deleteApplicationStage,
  getApplicationStages,
  getApplicationStage,
  updateApplicationStage,
} from "@/services/universals/application-stages.service";

export const useApplicationStages = () => {
  return useQuery({
    queryKey: ["application-stages"],
    queryFn: getApplicationStages,
  });
};

export const useApplicationStage = (id: number) => {
  return useQuery({
    queryKey: ["application-stage", id],
    queryFn: () => getApplicationStage(id),
    enabled: !!id,
  });
};

export const useCreateApplicationStage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createApplicationStage,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["application-stages"],
      });
    },
  });
};

export const useUpdateApplicationStage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateApplicationStage,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["application-stages"],
      });
      queryClient.invalidateQueries({
        queryKey: ["application-stage"],
      });
    },
  });
};

export const useDeleteApplicationStage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteApplicationStage,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["application-stages"],
      });
    },
  });
};

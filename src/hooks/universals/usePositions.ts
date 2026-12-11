import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createPosition,
  deletePosition,
  getPositions,
  getPosition,
  updatePosition,
} from "@/services/universals/positions.service";

export const usePositions = ({ search = "", page = 1, limit = 25 } = {}) => {
  return useQuery({
    queryKey: ["positions", search, page, limit],
    queryFn: () => getPositions(search, page, limit),
  });
};

export const usePosition = (id: number) => {
  return useQuery({
    queryKey: ["position", id],
    queryFn: () => getPosition(id),
    enabled: !!id,
  });
};

export const useCreatePosition = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createPosition,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["positions"],
      });
    },
  });
};

export const useUpdatePosition = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updatePosition,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["positions"],
      });
      queryClient.invalidateQueries({
        queryKey: ["position"],
      });
    },
  });
};

export const useDeletePosition = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deletePosition,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["positions"],
      });
    },
  });
};

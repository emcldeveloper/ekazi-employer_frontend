import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createCollege,
  deleteCollege,
  getColleges,
  getCollege,
  updateCollege,
} from "@/services/universals/colleges.service";

export const useColleges = ({ search = "", page = 1, limit = 25 } = {}) => {
  return useQuery({
    queryKey: ["colleges", search, page, limit],
    queryFn: () => getColleges(search, page, limit),
  });
};

export const useCollege = (id: number) => {
  return useQuery({
    queryKey: ["college", id],
    queryFn: () => getCollege(id),
    enabled: !!id,
  });
};

export const useCreateCollege = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCollege,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["colleges"],
      });
    },
  });
};

export const useUpdateCollege = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCollege,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["colleges"],
      });
      queryClient.invalidateQueries({
        queryKey: ["college"],
      });
    },
  });
};

export const useDeleteCollege = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCollege,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["colleges"],
      });
    },
  });
};

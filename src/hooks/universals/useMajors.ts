import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createMajor,
  deleteMajor,
  getMajors,
  getMajor,
  updateMajor,
} from "@/services/universals/majors.service";

export const useMajors = ({ search = "", page = 1, limit = 25 } = {}) => {
  return useQuery({
    queryKey: ["majors", search, page, limit],
    queryFn: () => getMajors(search, page, limit),
  });
};

export const useMajor = (id: number) => {
  return useQuery({
    queryKey: ["major", id],
    queryFn: () => getMajor(id),
    enabled: !!id,
  });
};

export const useCreateMajor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createMajor,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["majors"],
      });
    },
  });
};

export const useUpdateMajor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateMajor,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["majors"],
      });
      queryClient.invalidateQueries({
        queryKey: ["major"],
      });
    },
  });
};

export const useDeleteMajor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteMajor,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["majors"],
      });
    },
  });
};

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createCourse,
  deleteCourse,
  getCourses,
  getCourse,
  updateCourse,
} from "@/services/universals/courses.service";

export const useCourses = ({ search = "", page = 1, limit = 50 } = {}) => {
  return useQuery({
    queryKey: ["courses", search, page, limit],
    queryFn: () => getCourses(search, page, limit),
  });
};

export const useCourse = (id: number) => {
  return useQuery({
    queryKey: ["course", id],
    queryFn: () => getCourse(id),
    enabled: !!id,
  });
};

export const useCreateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCourse,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
    },
  });
};

export const useUpdateCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCourse,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
      queryClient.invalidateQueries({
        queryKey: ["course"],
      });
    },
  });
};

export const useDeleteCourse = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCourse,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
    },
  });
};

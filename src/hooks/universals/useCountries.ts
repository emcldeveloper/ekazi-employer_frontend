import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createCountry,
  deleteCountry,
  getCountries,
  getCountry,
  updateCountry,
} from "@/services/universals/countries.service";

export const useCountries = ({ search = "", page = 1, limit = 25 } = {}) => {
  return useQuery({
    queryKey: ["countries", search, page, limit],
    queryFn: () => getCountries(search, page, limit),
  });
};

export const useCountry = (id: number) => {
  return useQuery({
    queryKey: ["country", id],
    queryFn: () => getCountry(id),
    enabled: !!id,
  });
};

export const useCreateCountry = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCountry,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["countries"],
      });
    },
  });
};

export const useUpdateCountry = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCountry,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["countries"],
      });
      queryClient.invalidateQueries({
        queryKey: ["country"],
      });
    },
  });
};

export const useDeleteCountry = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCountry,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["countries"],
      });
    },
  });
};

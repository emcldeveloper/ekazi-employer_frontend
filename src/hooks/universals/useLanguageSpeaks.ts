import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createLanguageSpeak,
  deleteLanguageSpeak,
  getLanguageSpeaks,
  getLanguageSpeak,
  updateLanguageSpeak,
} from "@/services/universals/language-speaks.service";

export const useLanguageSpeaks = () => {
  return useQuery({
    queryKey: ["language-speaks"],
    queryFn: getLanguageSpeaks,
  });
};

export const useLanguageSpeak = (id: number) => {
  return useQuery({
    queryKey: ["language-speak", id],
    queryFn: () => getLanguageSpeak(id),
    enabled: !!id,
  });
};

export const useCreateLanguageSpeak = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createLanguageSpeak,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["language-speaks"],
      });
    },
  });
};

export const useUpdateLanguageSpeak = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateLanguageSpeak,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["language-speaks"],
      });
      queryClient.invalidateQueries({
        queryKey: ["language-speak"],
      });
    },
  });
};

export const useDeleteLanguageSpeak = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteLanguageSpeak,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["language-speaks"],
      });
    },
  });
};

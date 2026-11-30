import { useQuery } from "@tanstack/react-query";
import { clientDetails } from "@/services/clients.service";

export const useClient = (id: number) => {
  return useQuery({
    queryFn: () => clientDetails(id),
    queryKey: ["client-details", id],
    enabled: !!id,
  });
};

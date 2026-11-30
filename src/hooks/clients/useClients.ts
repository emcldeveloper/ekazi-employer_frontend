import { useQuery } from "@tanstack/react-query";
import { clientsList } from "@/services/clients.service";

export const useClients = ({ page = 1, limit = 25, search = "" }) => {
  return useQuery({
    queryFn: () => clientsList(page, limit, search),
    queryKey: ["clients", page, limit, search],
  });
};

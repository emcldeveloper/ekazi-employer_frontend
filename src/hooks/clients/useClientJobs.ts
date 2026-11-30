import { useQuery } from "@tanstack/react-query";
import type { ClientJobsFilters } from "@/@types/clients";
import { clientJobs } from "@/services/clients.service";

export const useClientJobs = (filters: ClientJobsFilters) => {
  return useQuery({
    queryFn: () => clientJobs(filters),
    // Starts with "jobs" so job mutations that invalidate ["jobs"] refresh it
    queryKey: ["jobs", "client", filters],
    enabled: !!filters.clientId,
  });
};

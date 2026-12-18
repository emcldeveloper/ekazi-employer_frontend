import { getIndirectApplications } from "@/services/jobs.service";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export const useIndirectApplications = ({
  jobId,
  page,
  limit,
}: {
  jobId: number;
  page?: number;
  limit?: number;
}) => {
  return useQuery({
    queryKey: ["indirect-applications", jobId, page, limit],
    queryFn: () => getIndirectApplications({ jobId, page, limit }),
    enabled: !!jobId,
    placeholderData: keepPreviousData,
  });
};

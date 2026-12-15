import { getTrends } from "@/services/reports.service";
import { useQuery } from "@tanstack/react-query";

export const useTrends = () => {
  return useQuery({
    queryFn: () => getTrends(),
    queryKey: ["trends"],
  });
};

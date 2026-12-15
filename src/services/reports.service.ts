import api from "@/lib/axios";
import type { TrendsResponse } from "@/@types/reports";

export const getTrends = async (): Promise<TrendsResponse> => {
  const res = await api.get("/reports/trends");
  return res.data;
};

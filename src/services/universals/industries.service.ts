import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createIndustry = async (payload: UniversalPayload) => {
  const res = await api.post("/industries", payload);
  return res.data;
};

export const getIndustries = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/industries", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getIndustry = async (id: number) => {
  const res = await api.get(`/industries/${id}`);
  return res.data?.data;
};

export const updateIndustry = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/industries/${id}`, payload);
  return res.data;
};

export const deleteIndustry = async (id: number) => {
  const res = await api.delete(`/industries/${id}`);
  return res.data;
};

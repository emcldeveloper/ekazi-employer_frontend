import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createRegion = async (payload: UniversalPayload) => {
  const res = await api.post("/regions", payload);
  return res.data;
};

export const getRegions = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/regions", {
    params: {
      search,
      page,
      limit,
    },
  });

  return res.data;
};

export const getRegion = async (id: number) => {
  const res = await api.get(`/regions/${id}`);
  return res.data?.data;
};

export const updateRegion = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/regions/${id}`, payload);
  return res.data;
};

export const deleteRegion = async (id: number) => {
  const res = await api.delete(`/regions/${id}`);
  return res.data;
};

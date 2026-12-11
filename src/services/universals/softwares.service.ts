import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createSoftware = async (payload: UniversalPayload) => {
  const res = await api.post("/softwares", payload);
  return res.data;
};

export const getSoftwares = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/softwares", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getSoftware = async (id: number) => {
  const res = await api.get(`/softwares/${id}`);
  return res.data?.data;
};

export const updateSoftware = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/softwares/${id}`, payload);
  return res.data;
};

export const deleteSoftware = async (id: number) => {
  const res = await api.delete(`/softwares/${id}`);
  return res.data;
};

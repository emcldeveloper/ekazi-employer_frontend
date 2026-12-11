import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createPosition = async (payload: UniversalPayload) => {
  const res = await api.post("/positions", payload);
  return res.data;
};

export const getPositions = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/positions", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getPosition = async (id: number) => {
  const res = await api.get(`/positions/${id}`);
  return res.data?.data;
};

export const updatePosition = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/positions/${id}`, payload);
  return res.data;
};

export const deletePosition = async (id: number) => {
  const res = await api.delete(`/positions/${id}`);
  return res.data;
};

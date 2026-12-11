import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createPositionLevel = async (payload: UniversalPayload) => {
  const res = await api.post("/position-levels", payload);
  return res.data;
};

export const getPositionLevels = async () => {
  const res = await api.get("/position-levels");
  return res.data?.data;
};

export const getPositionLevel = async (id: number) => {
  const res = await api.get(`/position-levels/${id}`);
  return res.data?.data;
};

export const updatePositionLevel = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/position-levels/${id}`, payload);
  return res.data;
};

export const deletePositionLevel = async (id: number) => {
  const res = await api.delete(`/position-levels/${id}`);
  return res.data;
};

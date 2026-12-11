import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createApplicationStage = async (payload: UniversalPayload) => {
  const res = await api.post("/stages", payload);
  return res.data;
};

export const getApplicationStages = async () => {
  const res = await api.get("/stages");
  return res.data?.data;
};

export const getApplicationStage = async (id: number) => {
  const res = await api.get(`/stages/${id}`);
  return res.data?.data;
};

export const updateApplicationStage = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/stages/${id}`, payload);
  return res.data;
};

export const deleteApplicationStage = async (id: number) => {
  const res = await api.delete(`/stages/${id}`);
  return res.data;
};

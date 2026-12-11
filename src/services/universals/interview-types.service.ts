import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createInterviewType = async (payload: UniversalPayload) => {
  const res = await api.post("/interview-types", payload);
  return res.data;
};

export const getInterviewTypes = async () => {
  const res = await api.get("/interview-types");
  return res.data?.data;
};

export const getInterviewType = async (id: number) => {
  const res = await api.get(`/interview-types/${id}`);
  return res.data?.data;
};

export const updateInterviewType = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/interview-types/${id}`, payload);
  return res.data;
};

export const deleteInterviewType = async (id: number) => {
  const res = await api.delete(`/interview-types/${id}`);
  return res.data;
};

import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createLanguageWrite = async (payload: UniversalPayload) => {
  const res = await api.post("/language-writes", payload);
  return res.data;
};

export const getLanguageWrites = async () => {
  const res = await api.get("/language-writes");
  return res.data?.data;
};

export const getLanguageWrite = async (id: number) => {
  const res = await api.get(`/language-writes/${id}`);
  return res.data?.data;
};

export const updateLanguageWrite = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/language-writes/${id}`, payload);
  return res.data;
};

export const deleteLanguageWrite = async (id: number) => {
  const res = await api.delete(`/language-writes/${id}`);
  return res.data;
};

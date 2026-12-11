import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createLanguageRead = async (payload: UniversalPayload) => {
  const res = await api.post("/language-reads", payload);
  return res.data;
};

export const getLanguageReads = async () => {
  const res = await api.get("/language-reads");
  return res.data?.data;
};

export const getLanguageRead = async (id: number) => {
  const res = await api.get(`/language-reads/${id}`);
  return res.data?.data;
};

export const updateLanguageRead = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/language-reads/${id}`, payload);
  return res.data;
};

export const deleteLanguageRead = async (id: number) => {
  const res = await api.delete(`/language-reads/${id}`);
  return res.data;
};

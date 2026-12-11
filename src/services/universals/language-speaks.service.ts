import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createLanguageSpeak = async (payload: UniversalPayload) => {
  const res = await api.post("/language-speaks", payload);
  return res.data;
};

export const getLanguageSpeaks = async () => {
  const res = await api.get("/language-speaks");
  return res.data?.data;
};

export const getLanguageSpeak = async (id: number) => {
  const res = await api.get(`/language-speaks/${id}`);
  return res.data?.data;
};

export const updateLanguageSpeak = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/language-speaks/${id}`, payload);
  return res.data;
};

export const deleteLanguageSpeak = async (id: number) => {
  const res = await api.delete(`/language-speaks/${id}`);
  return res.data;
};

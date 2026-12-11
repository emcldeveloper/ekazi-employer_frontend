import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createLanguageUnderstand = async (payload: UniversalPayload) => {
  const res = await api.post("/language-understands", payload);
  return res.data;
};

export const getLanguageUnderstands = async () => {
  const res = await api.get("/language-understands");
  return res.data?.data;
};

export const getLanguageUnderstand = async (id: number) => {
  const res = await api.get(`/language-understands/${id}`);
  return res.data?.data;
};

export const updateLanguageUnderstand = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/language-understands/${id}`, payload);
  return res.data;
};

export const deleteLanguageUnderstand = async (id: number) => {
  const res = await api.delete(`/language-understands/${id}`);
  return res.data;
};

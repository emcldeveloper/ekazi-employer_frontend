import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createLanguage = async (payload: UniversalPayload) => {
  const res = await api.post("/languages", payload);
  return res.data;
};

export const getLanguages = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/languages", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getLanguage = async (id: number) => {
  const res = await api.get(`/languages/${id}`);
  return res.data?.data;
};

export const updateLanguage = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/languages/${id}`, payload);
  return res.data;
};

export const deleteLanguage = async (id: number) => {
  const res = await api.delete(`/languages/${id}`);
  return res.data;
};

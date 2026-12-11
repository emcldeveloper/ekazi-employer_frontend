import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createPersonality = async (payload: UniversalPayload) => {
  const res = await api.post("/personalities", payload);
  return res.data;
};

export const getPersonalities = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/personalities", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getPersonality = async (id: number) => {
  const res = await api.get(`/personalities/${id}`);
  return res.data?.data;
};

export const updatePersonality = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/personalities/${id}`, payload);
  return res.data;
};

export const deletePersonality = async (id: number) => {
  const res = await api.delete(`/personalities/${id}`);
  return res.data;
};

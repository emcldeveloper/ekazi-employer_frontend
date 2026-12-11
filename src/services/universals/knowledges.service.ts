import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createKnowledge = async (payload: UniversalPayload) => {
  const res = await api.post("/knowledge", payload);
  return res.data;
};

export const getKnowledges = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/knowledge", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getKnowledge = async (id: number) => {
  const res = await api.get(`/knowledge/${id}`);
  return res.data?.data;
};

export const updateKnowledge = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/knowledge/${id}`, payload);
  return res.data;
};

export const deleteKnowledge = async (id: number) => {
  const res = await api.delete(`/knowledge/${id}`);
  return res.data;
};

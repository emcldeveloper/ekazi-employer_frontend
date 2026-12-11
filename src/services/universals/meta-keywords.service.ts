import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createMetaKeyword = async (payload: UniversalPayload) => {
  const res = await api.post("/meta-keywords", payload);
  return res.data;
};

export const getMetaKeywords = async (
  search: string = "",
  page: number = 1,
  limit: number = 50,
) => {
  const res = await api.get("/meta-keywords", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getMetaKeyword = async (id: number) => {
  const res = await api.get(`/meta-keywords/${id}`);
  return res.data?.data;
};

export const updateMetaKeyword = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/meta-keywords/${id}`, payload);
  return res.data;
};

export const deleteMetaKeyword = async (id: number) => {
  const res = await api.delete(`/meta-keywords/${id}`);
  return res.data;
};

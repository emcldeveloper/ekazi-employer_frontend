import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createCulture = async (payload: UniversalPayload) => {
  const res = await api.post("/cultures", payload);
  return res.data;
};

export const getCultures = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/cultures", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getCulture = async (id: number) => {
  const res = await api.get(`/cultures/${id}`);
  return res.data?.data;
};

export const updateCulture = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/cultures/${id}`, payload);
  return res.data;
};

export const deleteCulture = async (id: number) => {
  const res = await api.delete(`/cultures/${id}`);
  return res.data;
};

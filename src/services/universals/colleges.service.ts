import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createCollege = async (payload: UniversalPayload) => {
  const res = await api.post("/colleges", payload);
  return res.data;
};

export const getColleges = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/colleges", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getCollege = async (id: number) => {
  const res = await api.get(`/colleges/${id}`);
  return res.data?.data;
};

export const updateCollege = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/colleges/${id}`, payload);
  return res.data;
};

export const deleteCollege = async (id: number) => {
  const res = await api.delete(`/colleges/${id}`);
  return res.data;
};

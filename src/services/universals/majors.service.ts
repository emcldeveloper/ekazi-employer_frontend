import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createMajor = async (payload: UniversalPayload) => {
  const res = await api.post("/majors", payload);
  return res.data;
};

export const getMajors = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/majors", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getMajor = async (id: number) => {
  const res = await api.get(`/majors/${id}`);
  return res.data?.data;
};

export const updateMajor = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/majors/${id}`, payload);
  return res.data;
};

export const deleteMajor = async (id: number) => {
  const res = await api.delete(`/majors/${id}`);
  return res.data;
};

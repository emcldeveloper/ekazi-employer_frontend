import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createEducationLevel = async (payload: UniversalPayload) => {
  const res = await api.post("/education-levels", payload);
  return res.data;
};

export const getEducationLevels = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/education-levels", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getEducationLevel = async (id: number) => {
  const res = await api.get(`/education-levels/${id}`);
  return res.data?.data;
};

export const updateEducationLevel = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/education-levels/${id}`, payload);
  return res.data;
};

export const deleteEducationLevel = async (id: number) => {
  const res = await api.delete(`/education-levels/${id}`);
  return res.data;
};

import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createProficiency = async (payload: UniversalPayload) => {
  const res = await api.post("/proficiencies", payload);
  return res.data;
};

export const getProficiencies = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/proficiencies", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getProficiency = async (id: number) => {
  const res = await api.get(`/proficiencies/${id}`);
  return res.data?.data;
};

export const updateProficiency = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/proficiencies/${id}`, payload);
  return res.data;
};

export const deleteProficiency = async (id: number) => {
  const res = await api.delete(`/proficiencies/${id}`);
  return res.data;
};

import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createGender = async (payload: UniversalPayload) => {
  const res = await api.post("/genders", payload);
  return res.data;
};

export const getGenders = async () => {
  const res = await api.get("/genders");
  return res.data?.data;
};

export const getGender = async (id: number) => {
  const res = await api.get(`/genders/${id}`);
  return res.data?.data;
};

export const updateGender = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/genders/${id}`, payload);
  return res.data;
};

export const deleteGender = async (id: number) => {
  const res = await api.delete(`/genders/${id}`);
  return res.data;
};

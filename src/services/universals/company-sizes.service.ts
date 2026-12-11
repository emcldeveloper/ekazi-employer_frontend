import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createCompanySize = async (payload: UniversalPayload) => {
  const res = await api.post("/company-sizes", payload);
  return res.data;
};

export const getCompanySizes = async () => {
  const res = await api.get("/company-sizes");
  return res.data?.data;
};

export const getCompanySize = async (id: number) => {
  const res = await api.get(`/company-sizes/${id}`);
  return res.data?.data;
};

export const updateCompanySize = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/company-sizes/${id}`, payload);
  return res.data;
};

export const deleteCompanySize = async (id: number) => {
  const res = await api.delete(`/company-sizes/${id}`);
  return res.data;
};

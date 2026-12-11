import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createCompanyType = async (payload: UniversalPayload) => {
  const res = await api.post("/company-type", payload);
  return res.data;
};

export const getCompanyTypes = async () => {
  const res = await api.get("/company-type");
  return res.data?.data;
};

export const getCompanyType = async (id: number) => {
  const res = await api.get(`/company-type/${id}`);
  return res.data?.data;
};

export const updateCompanyType = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/company-type/${id}`, payload);
  return res.data;
};

export const deleteCompanyType = async (id: number) => {
  const res = await api.delete(`/company-type/${id}`);
  return res.data;
};

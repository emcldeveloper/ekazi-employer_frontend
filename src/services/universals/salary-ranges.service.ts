import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createSalaryRange = async (payload: UniversalPayload) => {
  const res = await api.post("/salary-ranges", payload);
  return res.data;
};

export const getSalaryRanges = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/salary-ranges", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getSalaryRange = async (id: number) => {
  const res = await api.get(`/salary-ranges/${id}`);
  return res.data?.data;
};

export const updateSalaryRange = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/salary-ranges/${id}`, payload);
  return res.data;
};

export const deleteSalaryRange = async (id: number) => {
  const res = await api.delete(`/salary-ranges/${id}`);
  return res.data;
};

import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createJobType = async (payload: UniversalPayload) => {
  const res = await api.post("/job-types", payload);
  return res.data;
};

export const getJobTypes = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/job-types", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getJobType = async (id: number) => {
  const res = await api.get(`/job-types/${id}`);
  return res.data?.data;
};

export const updateJobType = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/job-types/${id}`, payload);
  return res.data;
};

export const deleteJobType = async (id: number) => {
  const res = await api.delete(`/job-types/${id}`);
  return res.data;
};

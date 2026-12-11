import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createTool = async (payload: UniversalPayload) => {
  const res = await api.post("/tools", payload);
  return res.data;
};

export const getTools = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/tools", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getTool = async (id: number) => {
  const res = await api.get(`/tools/${id}`);
  return res.data?.data;
};

export const updateTool = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/tools/${id}`, payload);
  return res.data;
};

export const deleteTool = async (id: number) => {
  const res = await api.delete(`/tools/${id}`);
  return res.data;
};

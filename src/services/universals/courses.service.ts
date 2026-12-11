import type { UniversalPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createCourse = async (payload: UniversalPayload) => {
  const res = await api.post("/courses", payload);
  return res.data;
};

export const getCourses = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/courses", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getCourse = async (id: number) => {
  const res = await api.get(`/courses/${id}`);
  return res.data?.data;
};

export const updateCourse = async ({
  id,
  payload,
}: {
  id: number;
  payload: UniversalPayload;
}) => {
  const res = await api.patch(`/courses/${id}`, payload);
  return res.data;
};

export const deleteCourse = async (id: number) => {
  const res = await api.delete(`/courses/${id}`);
  return res.data;
};

import type { CountryPayload } from "@/@types/universals";
import api from "@/lib/axios";

export const createCountry = async (payload: CountryPayload) => {
  const res = await api.post("/countries", payload);
  return res.data;
};

export const getCountries = async (
  search: string,
  page: number,
  limit: number,
) => {
  const res = await api.get("/countries", {
    params: {
      search,
      page,
      limit,
    },
  });
  return res.data;
};

export const getCountry = async (id: number) => {
  const res = await api.get(`/countries/${id}`);
  return res.data?.data;
};

export const updateCountry = async ({
  id,
  payload,
}: {
  id: number;
  payload: CountryPayload;
}) => {
  const res = await api.patch(`/countries/${id}`, payload);
  return res.data;
};

export const deleteCountry = async (id: number) => {
  const res = await api.delete(`/countries/${id}`);
  return res.data;
};

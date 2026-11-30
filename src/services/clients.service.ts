import type {
  ClientJobsFilters,
  CreateClientPayload,
  RecruiterClientListResponse,
  UpdateClientPayload,
} from "@/@types/clients";
import api from "@/lib/axios";

export const clientsList = async (
  page = 1,
  limit = 25,
  search = "",
): Promise<RecruiterClientListResponse> => {
  const res = await api.get("/recruiter/employers", {
    params: {
      page,
      limit,
      search,
    },
  });
  return res.data;
};

export const clientDetails = async (id: number) => {
  const res = await api.get(`/recruiter/employers/${id}`);
  return res.data?.data;
};

// Jobs a recruiter created on behalf of one client
export const clientJobs = async ({
  clientId,
  page = 1,
  limit = 10,
  search = "",
}: ClientJobsFilters) => {
  const res = await api.get("/recruiter/employers/jobs", {
    params: {
      client_id: clientId,
      page,
      limit,
      search,
    },
  });
  return res.data;
};

export const createClient = async (payload: CreateClientPayload | FormData) => {
  const res = await api.post("/recruiter/employers", payload);
  return res.data;
};

export const updateClient = async ({
  id,
  payload,
}: {
  id: number;
  payload: UpdateClientPayload;
}) => {
  const res = await api.put(`/recruiter/employers/${id}`, payload);
  return res.data;
};

export const deleteClient =async (id: number) => {
  const res = await api.delete(`/recruiter/employers/${id}`);
  return res.data;
};

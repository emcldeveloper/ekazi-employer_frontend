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

// Multipart is only needed when there is a logo to upload
const toRequestBody = (payload: CreateClientPayload | UpdateClientPayload) => {
  if (!payload.logo) return payload;

  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value === undefined) return;
    // FormData has no null, so cleared fields are sent as empty strings
    formData.append(key, value instanceof File ? value : String(value ?? ""));
  });
  return formData;
};

export const createClient = async (payload: CreateClientPayload) => {
  const res = await api.post("/recruiter/employers", toRequestBody(payload));
  return res.data;
};

export const updateClient = async ({
  id,
  payload,
}: {
  id: number;
  payload: UpdateClientPayload;
}) => {
  const res = await api.patch(
    `/recruiter/employers/${id}`,
    toRequestBody(payload),
  );
  return res.data;
};

export const deleteClient = async (id: number) => {
  const res = await api.delete(`/recruiter/employers/${id}`);
  return res.data;
};

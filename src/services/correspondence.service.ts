import type {
  CreateThreadPayload,
  SendMessagePayload,
} from "@/@types/correspondences";
import api from "@/lib/axios";

export const createThread = async (payload: CreateThreadPayload) => {
  const res = await api.post("/correspondence/threads", payload);
  return res.data;
};

export const getThreads = async () => {
  const res = await api.get("/correspondence/threads");
  return res.data;
};

export const getSingleThread = async (id: number) => {
  const res = await api.get(`/correspondence/threads/${id}`);
  return res.data;
};

export const threadMessages = async (threadId: number) => {
  const res = await api.get(`/correspondence/threads/${threadId}/messages`);
  return res.data;
};

// The thread is identified by payload.thread_id
export const sendThreadMessage = async (payload: SendMessagePayload) => {
  const res = await api.post(`/correspondence/messages`, payload);
  return res.data;
};

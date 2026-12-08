import type {
  Article,
  ArticlePayload,
  ArticlesResponse,
  CommentPayload,
} from "@/@types/articles";
import api from "../lib/axios";

export const getArticles = async ({
  page,
  limit,
  search,
  status,
}: {
  page: number;
  limit: number;
  search: string;
  status: string;
}): Promise<ArticlesResponse> => {
  const res = await api.get("/blog-posts", {
    // The API ignores `limit` and reads the page size from `per_page`
    params: { page, per_page: limit, search, status },
  });
  return res.data;
};

// Multipart is only needed when there is a file to upload
const toRequestBody = (payload: Partial<ArticlePayload>) => {
  if (!payload.featured_image) return payload;

  const formData = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined) formData.append(key, value);
  });
  return formData;
};

export const createArticle = async (payload: ArticlePayload) => {
  const res = await api.post(`/blog-posts`, toRequestBody(payload));
  return res.data?.data;
};

export const getArticle = async (id: number): Promise<Article> => {
  const res = await api.get(`/blog-posts/${id}`);
  return res.data?.data;
};

export const updateArticle = async (
  id: number,
  payload: Partial<ArticlePayload>,
) => {
  const res = await api.patch(`/blog-posts/${id}`, toRequestBody(payload));
  return res.data;
};

export const deleteArticle = async (id: number) => {
  const res = await api.delete(`/blog-posts/${id}`);
  return res.data;
};

export const articleBySlugApi = async (slug: string) => {
  const res = await api.get(`/articles/${slug}`);
  return res.data;
};

export const createComment = async (id: number, payload: CommentPayload) => {
  const res = await api.post(`/articles/${id}/comments`, payload);
  return res.data;
};

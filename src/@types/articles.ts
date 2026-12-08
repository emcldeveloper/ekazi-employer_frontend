export type CommentPayload = {
  name: string;
  email: string;
  comment: string;
};

export type ArticleStatus = "draft" | "published";

// The API returns numeric columns as strings.
export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image: string | null;
  status: ArticleStatus;
  published_at: string | null;
  author_id: string;
  views: string;
  created_at: string;
  updated_at: string;
}

export interface ArticlesResponse {
  success: boolean;
  message: string;
  data: Article[];
  pagination: {
    total: number;
    page: number;
    per_page: number;
    total_pages: number;
  };
}

export interface ArticlePayload {
  title: string;
  excerpt: string;
  content: string;
  status: ArticleStatus;
  featured_image?: File;
}

export type ArticleFormValues = Omit<ArticlePayload, "featured_image"> & {
  image?: FileList;
};

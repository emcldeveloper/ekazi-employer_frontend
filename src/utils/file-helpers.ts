import { BASE_URL, IMG_BASE } from "@/config/config";

export const getFileUrl = (path: string | null | undefined): string => {
  if (!path) return "";
  // Already a full URL (e.g. S3, Cloudinary), leave it alone
  if (/^https?:\/\//i.test(path)) return path;
  return `${BASE_URL.replace(/\/$/, "")}/${path.replace(/^\//, "")}`;
};

/**
 * Files uploaded through the legacy API (e.g. indirect application
 * attachments under `uploads/`) are served from IMG_BASE, not BASE_URL.
 * Segments are encoded because original file names contain spaces,
 * brackets and other characters.
 */
export const getLegacyFileUrl = (path: string | null | undefined): string => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  const encoded = path
    .replace(/^\/+/, "")
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `${IMG_BASE.replace(/\/$/, "")}/${encoded}`;
};

export const getFileExtension = (name: string | null | undefined): string => {
  if (!name) return "";
  const dotIndex = name.lastIndexOf(".");
  return dotIndex === -1 ? "" : name.slice(dotIndex + 1).toLowerCase();
};

export const getFileNameFromUrl = (url: string | null | undefined): string => {
  if (!url) return "";
  const fullName = url.split("/").pop() as string;
  const dotIndex = fullName.lastIndexOf(".");
  if (dotIndex === -1) return fullName;

  const name = fullName.slice(0, dotIndex);
  const ext = fullName.slice(dotIndex);

  return name.length > 10 ? `${name.slice(0, 7)}...${ext}` : fullName;
};

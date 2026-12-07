export const DEFAULT_PRODUCT_FALLBACK = "/assets/logo.png";

/** Use the API-provided media URL as-is (presigned S3 GET URLs). */
export const resolveMediaUrl = (value?: string | null) => {
  if (!value) {
    return "";
  }

  const trimmed = value.trim();
  return trimmed || "";
};

export const normalizeImageSrc = (
  src?: string | null,
  fallback = DEFAULT_PRODUCT_FALLBACK
) => {
  if (!src) {
    return fallback;
  }

  const trimmed = src.trim();
  if (!trimmed) {
    return fallback;
  }

  return resolveMediaUrl(trimmed) || fallback;
};

export const shouldBypassImageOptimization = (src?: string | null) => {
  if (!src) {
    return false;
  }

  return src.startsWith("http://") || src.startsWith("https://");
};

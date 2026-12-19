const IMAGE_MIME_TYPES = new Set(["image/jpeg", "image/jpg", "image/png"]);
const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png"];
const VIDEO_EXTENSIONS = [".mp4", ".mov", ".avi", ".mkv"];

export const MAX_FILE_SIZE_BYTES = 100 * 1024 * 1024; // 100 MB
export const IMAGE_TIMEOUT_MS = 60 * 1000;
export const VIDEO_TIMEOUT_MS = 120 * 1000;
export const SAVE_TIMEOUT_MS = 60 * 1000;

export function detectMediaType(file) {
  if (!file) return null;

  const mime = (file.type || "").toLowerCase();
  const name = (file.name || "").toLowerCase();

  const hasImageExtension = IMAGE_EXTENSIONS.some((ext) => name.endsWith(ext));
  const hasVideoExtension = VIDEO_EXTENSIONS.some((ext) => name.endsWith(ext));

  if (IMAGE_MIME_TYPES.has(mime) || (mime === "" && hasImageExtension)) {
    return "image";
  }

  if (
    hasVideoExtension &&
    (mime.startsWith("video/") || mime === "" || mime === "application/octet-stream")
  ) {
    return "video";
  }

  return null;
}

export function validateMediaFile(file) {
  if (!file) {
    return "Please select an image or video file first.";
  }

  if (!detectMediaType(file)) {
    return "Unsupported file format. Please upload a JPG, JPEG, or PNG image, or an MP4, MOV, AVI, or MKV video.";
  }

  if (file.size === 0) {
    return "The selected file is empty. Please choose a valid image or video.";
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
    return `File is too large (${sizeMb} MB). Maximum allowed size is 100 MB.`;
  }

  return null;
}

export function normalizePrediction(payload) {
  if (!payload || typeof payload !== "object") {
    throw new Error("The inference service returned an empty response. Please try again.");
  }

  const rawLabel = payload.label;
  if (typeof rawLabel !== "string" || !rawLabel.trim()) {
    throw new Error("The inference service returned a prediction without a valid label.");
  }

  const label = rawLabel.trim().toLowerCase();
  let ansClaim;

  if (["real", "authentic", "original"].includes(label)) {
    ansClaim = true;
  } else if (["fake", "deepfake", "synthetic", "manipulated"].includes(label)) {
    ansClaim = false;
  } else {
    throw new Error(`The inference service returned an unrecognized label: "${rawLabel}".`);
  }

  const confidence = Number(payload.confidence);
  if (!Number.isFinite(confidence) || confidence < 0 || confidence > 100) {
    throw new Error("The inference service returned an invalid confidence score.");
  }

  return {
    ansClaim,
    ansPerc: formatConfidence(confidence),
    label: ansClaim ? "REAL" : "FAKE",
  };
}

export function toBooleanClaim(value) {
  if (typeof value === "string") {
    return value.trim().toLowerCase() === "true";
  }
  return Boolean(value);
}

export function formatConfidence(value) {
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return "—";
  return String(Math.round(numeric * 100) / 100);
}

export function getApiErrorMessage(
  error,
  fallbackMessage = "Something went wrong. Please try again.",
  serviceName = "server"
) {
  if (!error) return fallbackMessage;

  // Errors thrown by our own response validation already carry a useful message.
  if (!error.isAxiosError) {
    return error.message || fallbackMessage;
  }

  const code = error.code;
  if (
    code === "ECONNABORTED" ||
    code === "ETIMEDOUT" ||
    /timeout/i.test(error.message || "")
  ) {
    return `The request timed out while waiting for the ${serviceName}. Please try again.`;
  }

  if (code === "ERR_CANCELED") {
    return "The request was cancelled. Please try again.";
  }

  if (!error.response) {
    return `Unable to reach the ${serviceName}. Please check your connection and make sure the services are running.`;
  }

  const { status, data } = error.response;

  if (status === 413) {
    return "The file is too large for the server. Please upload a smaller file.";
  }

  if (status === 415) {
    return "This file format is not supported by the server.";
  }

  if (status === 503) {
    return "The service is temporarily unavailable. Please try again in a moment.";
  }

  if (status >= 500) {
    return `The ${serviceName} encountered an error while processing your request. Please try again.`;
  }

  const detail = data?.detail ?? data?.message ?? data?.error;
  if (typeof detail === "string" && detail.trim()) {
    return detail.trim();
  }

  if (Array.isArray(detail) && detail.length > 0) {
    const messages = detail
      .map((item) => (typeof item === "string" ? item : item?.msg))
      .filter(Boolean);
    if (messages.length > 0) {
      return messages.join("; ");
    }
  }

  if (status === 404) {
    return "The requested service endpoint was not found.";
  }

  return fallbackMessage;
}

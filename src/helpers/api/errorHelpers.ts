/**
 * Error normalisation for backend calls. Mirrors `helpers/api/errorHelpers.ts`
 * in bencch-client-app-web, adapted for plain `fetch` (no RTK Query here).
 */

export const DEFAULT_ERROR_MESSAGE = "An unexpected error occurred. Please try again.";
export const NETWORK_ERROR_MESSAGE =
  "We couldn't reach our servers. Check your connection and try again.";

interface ApiErrorResponse {
  status: "fail" | "error";
  message: string;
  errors?: string[] | null;
}

/** Thrown for any non-2xx response. `data` is the parsed JSON body, if any. */
export class ApiError extends Error {
  readonly status: number;
  readonly data: unknown;

  constructor(status: number, data: unknown) {
    super(extractMessage(data) ?? `Request failed with status ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isApiErrorResponse(data: unknown): data is ApiErrorResponse {
  return (
    isRecord(data) &&
    (data.status === "fail" || data.status === "error") &&
    typeof data.message === "string"
  );
}

/** Accepts `{ status, message }` or the same shape nested under `data`. */
function toApiErrorResponse(data: unknown): ApiErrorResponse | undefined {
  if (isApiErrorResponse(data)) return data;
  if (isRecord(data) && isApiErrorResponse(data.data)) return data.data;
  return undefined;
}

function extractMessage(data: unknown): string | undefined {
  const apiError = toApiErrorResponse(data);
  if (apiError) return apiError.message;
  if (isRecord(data) && typeof data.message === "string") return data.message;
  return undefined;
}

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

export function getErrorMessage(error: unknown): string {
  if (isApiError(error)) {
    if (error.status >= 500) return DEFAULT_ERROR_MESSAGE;
    const [firstValidationError] = getValidationErrors(error);
    return firstValidationError ?? error.message;
  }
  // `fetch` rejects with a TypeError on network failure or a CORS block.
  if (error instanceof TypeError) return NETWORK_ERROR_MESSAGE;
  if (error instanceof Error && error.message) return error.message;
  return DEFAULT_ERROR_MESSAGE;
}

export function getErrorStatus(error: unknown): number | undefined {
  return isApiError(error) ? error.status : undefined;
}

export function getValidationErrors(error: unknown): string[] {
  if (!isApiError(error)) return [];
  return toApiErrorResponse(error.data)?.errors ?? [];
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

/** Mirrors the backend's normalized error envelope (see server/src/lib/pipes/zod-validation.pipe.ts
 * and the NestJS default exception filter) so every failure is handled the same way,
 * regardless of whether it came from Zod validation or a thrown HttpException. */
interface ApiErrorBody {
  statusCode: number;
  error: string;
  message: string;
  details?: Record<string, string[]>;
}

/** Thrown for any non-2xx response. `details` carries per-field validation errors when present,
 * so callers (e.g. a form) can show them next to the right input instead of one generic message. */
export class ApiError extends Error {
  readonly statusCode: number;
  readonly details?: Record<string, string[]>;

  constructor(body: ApiErrorBody) {
    super(body.message);
    this.name = 'ApiError';
    this.statusCode = body.statusCode;
    this.details = body.details;
  }
}

interface ApiFetchOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  accessToken?: string;
}

/** Thin wrapper around fetch: serializes the body, attaches auth/JSON headers, and normalizes
 * every failure into an ApiError so calling code never has to touch raw Response objects. */
export async function apiFetch<TResponse>(path: string, options: ApiFetchOptions = {}): Promise<TResponse> {
  const { body, accessToken, headers, ...rest } = options;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  // logout returns an empty body (Nest's default 201 for a void handler, not 204) — read as
  // text first and only parse if there's actually something there, rather than assuming
  // a particular status code means "no body".
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    // A non-JSON or empty error body (e.g. the server is down, or a proxy/500 page in front
    // of it) falls back to a generic shape instead of crashing on `body.message` of null.
    throw new ApiError(
      data ?? { statusCode: response.status, error: response.statusText, message: 'Something went wrong. Please try again.' },
    );
  }

  return data as TResponse;
}

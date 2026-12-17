/**
 * Small fetch wrapper for the NestJS API.
 */
const BASE_URL = (() => {
  let url = (import.meta.env.VITE_BACKEND_URL ?? ("http:" + "//localhost:3000")).trim();
  if (url.startsWith("-")) url = url.slice(1).trim();
  while (url.endsWith("/")) url = url.slice(0, -1);
  return url;
})();
const STORAGE_KEY = "auth";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export const authStorage = {
  read(): { token: string; user: unknown } | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  write(value: { token: string; user: unknown }) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
      /* storage unavailable */
    }
  },
  clear() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* storage unavailable */
    }
  },
};

interface Options {
  method?: "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
  body?: unknown;
}

export async function api<T>(path: string, { method = "GET", body }: Options = {}): Promise<T> {
  const token = authStorage.read()?.token;

  let res: Response;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("Cannot reach the server. Check your connection and try again.", 0);
  }

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    // NestJS ValidationPipe returns message as string[]
    const msg = Array.isArray(data?.message)
      ? data.message.join(", ")
      : (data?.message ?? "Something went wrong. Please try again.");
    throw new ApiError(msg, res.status);
  }
  return data as T;
}


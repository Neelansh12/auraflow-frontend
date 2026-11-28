// Path: src/lib/api.ts
// Purpose: Axios instance — single place for baseURL, headers, error interceptors

import axios, { AxiosError, InternalAxiosRequestConfig, AxiosResponse } from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  timeout: 30000, // 30s — Gemini calls can be slow
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── Request Interceptor: log outgoing requests in dev ───────────────────────
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (process.env.NODE_ENV === "development") {
      console.log(`[AuraFlow API] ${config.method?.toUpperCase()} ${config.url}`);
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

// ─── Response Interceptor: normalize errors ──────────────────────────────────
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError<{ error?: string; message?: string }>) => {
    // Keep full technical log in the console (invisible to non-devs, clean UI)
    console.error("[AuraFlow API Error Debug]:", error);

    const status = error.response?.status;
    const rawMessage =
      error.response?.data?.error ??
      error.response?.data?.message ??
      error.message ??
      "";

    let cleanMessage = "An unexpected error occurred. Please try again.";

    const isNetworkError = !error.response || error.code === "ERR_NETWORK" || rawMessage.toLowerCase().includes("network error");
    const isGeminiQuota = status === 429 ||
      rawMessage.toLowerCase().includes("rate limit") ||
      rawMessage.toLowerCase().includes("quota") ||
      rawMessage.toLowerCase().includes("exhausted");
    const isAiGeneration = rawMessage.toLowerCase().includes("gemini") ||
      rawMessage.toLowerCase().includes("generation") ||
      rawMessage.toLowerCase().includes("ai content");

    if (isGeminiQuota) {
      cleanMessage = "AI service is temporarily unavailable because the Gemini API limit has been reached. Please try again in a few minutes.";
    } else if (isNetworkError) {
      cleanMessage = "Unable to connect to AuraFlow services. Please check your connection and try again.";
    } else if (isAiGeneration) {
      cleanMessage = "Something went wrong while generating AI content. Please try again.";
    } else if (rawMessage) {
      cleanMessage = rawMessage;
    }

    // Attach a clean message so components can display it without parsing
    const enrichedError = new Error(cleanMessage) as Error & { statusCode: number; rawError: AxiosError };
    enrichedError.statusCode = status ?? 500;
    enrichedError.rawError = error;

    return Promise.reject(enrichedError);
  }
);

// ─── Typed helper wrappers ────────────────────────────────────────────────────

export async function get<T>(url: string, params?: Record<string, unknown>): Promise<T> {
  const res = await api.get<T>(url, { params });
  return res.data;
}

export async function post<T>(url: string, body?: unknown): Promise<T> {
  const res = await api.post<T>(url, body);
  return res.data;
}

export async function postLong<T>(url: string, body?: unknown): Promise<T> {
  const res = await api.post<T>(url, body, { timeout: 120000 });
  return res.data;
}

export async function postForm<T>(url: string, formData: FormData): Promise<T> {
  const res = await api.post<T>(url, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
}

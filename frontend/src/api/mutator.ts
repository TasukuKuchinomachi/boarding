// Custom mutator for Orval-generated code
// This file is used when running `npm run generate:api`
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8080";

export const customInstance = async <T>(config: {
  url: string;
  method: string;
  params?: Record<string, string>;
  data?: unknown;
  headers?: Record<string, string>;
}): Promise<T> => {
  const query = config.params ? "?" + new URLSearchParams(config.params).toString() : "";
  const response = await fetch(`${API_BASE_URL}${config.url}${query}`, {
    method: config.method.toUpperCase(),
    headers: { "Content-Type": "application/json", ...config.headers },
    body: config.data ? JSON.stringify(config.data) : undefined,
  });
  if (response.status === 204) return undefined as unknown as T;
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json() as Promise<T>;
};

export default customInstance;

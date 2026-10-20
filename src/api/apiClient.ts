const API_BASE_URL = (
  import.meta as ImportMeta & {
    env: { VITE_API_URL?: string };
  }
).env.VITE_API_URL;

interface ApiOptions extends RequestInit {
  headers?: Record<string, string>;
}

export const apiClient = async <T>(
  endpoint: string,
  options: ApiOptions = {},
): Promise<T> => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  let data: unknown = null;

  try {
    data = await response.json();
  } catch {
    data = null;
  }

  // Authentication failed / session expired
  if (response.status === 401) {
    localStorage.removeItem("user");

    window.location.replace("/login");

    throw new Error(
      "Your session expired. Please login again."
    );
  }

  // Authenticated but not authorized
  if (response.status === 403) {
    const message =
      typeof data === "object" &&
      data !== null &&
      "message" in data &&
      typeof data.message === "string"
        ? data.message
        : "You do not have permission to perform this action.";

    throw new Error(message);
  }

  if (!response.ok) {
    const message =
      typeof data === "object" &&
      data !== null &&
      "message" in data &&
      typeof data.message === "string"
        ? data.message
        : "Something went wrong with the request.";

    throw new Error(message);
  }

  return data as T;
};
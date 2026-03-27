const API_BASE_URL = import.meta.env.VITE_API_URL || "";

// 🔐 In-memory token store (set from AuthContext)
let accessToken: string | null = null;

// 👉 Setter (used by AuthContext)
export function setAccessToken(token: string | null) {
  accessToken = token;
}

// 🔄 Refresh token request
async function refreshAccessToken(): Promise<string | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: "POST",
      credentials: "include", // 🔥 IMPORTANT (for cookie)
    });

    if (!res.ok) throw new Error("Refresh failed");

    const data = await res.json();

    accessToken = data.accessToken;

    return accessToken;
  } catch (err) {
    accessToken = null;
    return null;
  }
}

// 🔥 MAIN API CLIENT
export async function apiClient<T>(
  endpoint: string,
  options: RequestInit = {},
  retry = true // prevent infinite loops
): Promise<T> {
  const isFormData = options.body instanceof FormData;

  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    credentials: "include", // 🔥 send cookies (refresh token)
    headers: {
      ...(!isFormData && { "Content-Type": "application/json" }),
      ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
      ...options.headers,
    },
  });

  // 🔥 HANDLE TOKEN EXPIRY
  if (res.status === 401 && retry) {
    const newToken = await refreshAccessToken();

    if (newToken) {
      // 🔁 retry original request with new token
      return apiClient<T>(endpoint, options, false);
    } else {
      throw new Error("Session expired. Please login again.");
    }
  }

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(error.message || "API Error");
  }

  return res.json();
}
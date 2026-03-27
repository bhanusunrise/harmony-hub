import { apiClient } from "@/api/client";

// ✅ Define response type
export interface VerifyLoginOtpResponse {
  message: string;
  accessToken: string; // ✅ ADD THIS
  user: {
    id: number;
    name: string;
    email: string;
    role: "admin" | "cashier";
  };
}

export async function loginApi(email: string, password: string) {
  return apiClient("/users/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function verifyLoginOtpApi(
  email: string,
  otp: string
): Promise<VerifyLoginOtpResponse> {
  return apiClient<VerifyLoginOtpResponse>("/users/verify-login-otp", {
    method: "POST",
    body: JSON.stringify({ email, otp }),
  });
}
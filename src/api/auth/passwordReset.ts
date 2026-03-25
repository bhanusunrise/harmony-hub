import { apiClient } from "@/api/client";

export async function requestPasswordReset(email: string) {
  return apiClient("/users/request-password-reset", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

export async function verifyOtp(email: string, otp: string) {
  return apiClient("/users/verify-otp", {
    method: "POST",
    body: JSON.stringify({ email, otp }),
  });
}

export async function resetPassword(email: string, newPassword: string) {
  return apiClient("/users/reset-password", {
    method: "POST",
    body: JSON.stringify({ email, newPassword }),
  });
}
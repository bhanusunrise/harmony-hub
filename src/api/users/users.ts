import { apiClient } from "../client";
import {
  User,
  CreateUserRequest,
  UploadProfilePictureResponse,
  UpdateUserRequest,
  UpdateProfileRequest,
} from "./_types";

export async function getUsersApi(): Promise<User[]> {
  return apiClient<User[]>("/users");
}

export async function createUserApi(data: CreateUserRequest): Promise<User> {
  return apiClient<User>("/users", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function deleteUserApi(id: number): Promise<void> {
  return apiClient<void>(`/users/${id}`, {
    method: "DELETE",
  });
}

export async function updateUserApi(
  id: number,
  data: UpdateUserRequest
): Promise<User> {
  return apiClient<User>(`/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

// 🔥 NEW: Upload Profile Picture
export async function uploadProfilePictureApi(
  userId: number,
  file: File
): Promise<UploadProfilePictureResponse> {
  const formData = new FormData();
  formData.append("file", file);

  return apiClient<UploadProfilePictureResponse>(
    `/users/${userId}/upload-profile-picture`,
    {
      method: "POST",
      body: formData,
      // ⚠️ DO NOT set Content-Type (browser will set automatically)
    }
  );
}

export const updateProfileApi = async (data: UpdateProfileRequest) => {
  return apiClient("/users/profile", {
    method: "PUT",
    body: JSON.stringify(data),
  });
};
import { apiClient } from "../client";
import {
  User,
  CreateUserRequest,
  UploadProfilePictureResponse,
  UpdateUserRequest,
  UpdateProfileRequest,
  GetUsersParams,
  PaginatedUsersResponse,
} from "./_types";

/**
 * Build query string safely.
 * Ensures values like 0 are not skipped.
 */
function buildQuery(params?: Record<string, any>) {
  if (!params) return "";

  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      query.append(key, String(value));
    }
  });

  const queryString = query.toString();
  return queryString ? `?${queryString}` : "";
}

/**
 * Fetch users.
 *
 * Backward compatible:
 * - If no params are provided, behaves exactly like before.
 * - If backend returns array, it still works.
 * - If backend returns { count, data }, it is normalized.
 */
export async function getUsersApi(
  params?: GetUsersParams
): Promise<PaginatedUsersResponse> {
  const query = buildQuery(params);

  const response = await apiClient<User[] | PaginatedUsersResponse>(
    `/users${query}`
  );

  /**
   * Normalize response to always return { count, data }.
   */
  if (Array.isArray(response)) {
    return {
      count: response.length,
      data: response,
    };
  }

  return response;
}

/**
 * Create a new user.
 */
export async function createUserApi(
  data: CreateUserRequest
): Promise<User> {
  return apiClient<User>("/users", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

/**
 * Delete a user by ID.
 */
export async function deleteUserApi(id: number): Promise<void> {
  return apiClient<void>(`/users/${id}`, {
    method: "DELETE",
  });
}

/**
 * Update a user by ID.
 */
export async function updateUserApi(
  id: number,
  data: UpdateUserRequest
): Promise<User> {
  return apiClient<User>(`/users/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

/**
 * Upload profile picture for a user.
 */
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
    }
  );
}

/**
 * Update logged-in user profile.
 */
export const updateProfileApi = async (
  data: UpdateProfileRequest
) => {
  return apiClient("/users/profile", {
    method: "PUT",
    body: JSON.stringify(data),
  });
};
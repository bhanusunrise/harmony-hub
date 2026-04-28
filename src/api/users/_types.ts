/**
 * Represents a user entity.
 */
export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "cashier";
  created_at: string;

  /**
   * Optional profile picture fields.
   */
  profile_picture?: string | null;
  profile_picture_url?: string | null;
}

/**
 * Request payload for creating a user.
 */
export interface CreateUserRequest {
  name: string;
  email: string;
  role: "admin" | "cashier";
}

/**
 * Response returned after uploading a profile picture.
 */
export interface UploadProfilePictureResponse {
  message: string;
  path: string;
  url: string;
}

/**
 * Request payload for updating a user.
 */
export interface UpdateUserRequest {
  name?: string;
  email?: string;
  role?: "admin" | "cashier";
}

/**
 * Request payload for updating logged-in user profile.
 */
export interface UpdateProfileRequest {
  name: string;
}

/**
 * Query parameters for fetching users.
 */
export interface GetUsersParams {
  q?: string;
  limit?: number;
  offset?: number;
  order_by?: "id" | "name" | "email" | "created_at";
  order_dir?: "asc" | "desc";
}

/**
 * Standard paginated response.
 */
export interface PaginatedUsersResponse {
  count: number;
  data: User[];
}
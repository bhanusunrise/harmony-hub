export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "cashier";
  created_at: string;

  // 🔥 NEW
  profile_picture?: string | null;
  profile_picture_url?: string | null;
}

export interface CreateUserRequest {
  name: string;
  email: string;
  role: "admin" | "cashier";
}

// 🔥 NEW
export interface UploadProfilePictureResponse {
  message: string;
  path: string;
  url: string;
}

export interface UpdateUserRequest {
  name?: string;
  email?: string;
  role?: "admin" | "cashier";
}

export interface UpdateProfileRequest {
  name: string;
}
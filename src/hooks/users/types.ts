/**
 * Hook contract for creating a user.
 */
import { CreateUserRequest } from "@/api/users/_types";

export interface CreateUserResponse {
  id: number;
  name: string;
  email: string;
  role: "admin" | "cashier";
  created_at: string;
}

export interface UseCreateUser {
  createUser: (data: CreateUserRequest) => Promise<CreateUserResponse>;
  loading: boolean;
}
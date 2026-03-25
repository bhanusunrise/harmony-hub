import { CreateUserRequest, CreateUserResponse } from "@/api/users/_types";

export interface UseCreateUser {
  createUser: (data: CreateUserRequest) => Promise<CreateUserResponse>;
  loading: boolean;
}
import { apiClient } from "../client";
import { User, CreateUserRequest } from "./_types";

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
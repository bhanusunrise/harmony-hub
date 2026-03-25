import { useState } from "react";
import { createUserApi } from "@/api/users/users";
import { CreateUserRequest, User } from "@/api/users/_types";

export function useCreateUser() {
  const [loading, setLoading] = useState(false);

  const createUser = async (data: CreateUserRequest): Promise<User> => {
    try {
      setLoading(true);
      return await createUserApi(data);
    } finally {
      setLoading(false);
    }
  };

  return { createUser, loading };
}
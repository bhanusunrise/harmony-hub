import { useState } from "react";
import { updateUserApi } from "@/api/users/users";
import { UpdateUserRequest } from "@/api/users/_types";

export function useUpdateUser() {
  const [loading, setLoading] = useState(false);

  const updateUser = async (
    id: number,
    data: UpdateUserRequest
  ) => {
    try {
      setLoading(true);
      return await updateUserApi(id, data);
    } finally {
      setLoading(false);
    }
  };

  return { updateUser, loading };
}
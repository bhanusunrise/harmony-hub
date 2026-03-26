import { useState } from "react";
import { updateUserApi } from "@/api/users/users";

export function useUpdateUser() {
  const [loading, setLoading] = useState(false);

  const updateUser = async (
    id: number,
    data: { name?: string; password?: string }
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
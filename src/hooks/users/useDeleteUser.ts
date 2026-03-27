import { useState } from "react";
import { deleteUserApi } from "@/api/users/users";

export function useDeleteUser() {
  const [loading, setLoading] = useState(false);

  const deleteUser = async (id: number): Promise<void> => {
    try {
      setLoading(true);
      await deleteUserApi(id);
    } finally {
      setLoading(false);
    }
  };

  return { deleteUser, loading };
}
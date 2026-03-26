import { useEffect, useState } from "react";
import { getUsersApi, deleteUserApi } from "@/api/users/users";
import { User } from "@/api/users/_types";

export function useUsers() {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await getUsersApi();
      setData(res);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id: number) => {
    await deleteUserApi(id);
    setData((prev) => prev.filter((u) => u.id !== id));
  };

  // 🔥 NEW: update user locally (after upload)
  const updateUserLocal = (updatedUser: Partial<User> & { id: number }) => {
    setData((prev) =>
      prev.map((u) =>
        u.id === updatedUser.id ? { ...u, ...updatedUser } : u
      )
    );
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return { data, loading, fetchUsers, deleteUser, updateUserLocal };
}
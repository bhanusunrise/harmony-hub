import { useEffect, useState } from "react";
import { getUsersApi, deleteUserApi } from "@/api/users/users";
import { User, GetUsersParams } from "@/api/users/_types";

/**
 * Hook to manage users with search, sorting, and pagination.
 * Maintains backward compatibility with existing UI usage.
 */
export function useUsers(initialParams?: Partial<GetUsersParams>) {
  const [data, setData] = useState<User[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  /**
   * Query parameters for backend requests.
   */
  const [params, setParamsState] = useState<GetUsersParams>({
    q: "",
    limit: 10,
    offset: 0,
    order_by: "created_at",
    order_dir: "desc",
    ...initialParams,
  });

  /**
   * Fetch users based on current query parameters.
   */
  const fetchUsers = async (overrideParams?: Partial<GetUsersParams>) => {
    try {
      setLoading(true);

      const finalParams = {
        ...params,
        ...overrideParams,
      };

      const res = await getUsersApi(finalParams);

      setData(res.data);
      setCount(res.count);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update query parameters and trigger refetch.
   */
  const setParams = (newParams: Partial<GetUsersParams>) => {
    setParamsState((prev) => {
      const updated = { ...prev, ...newParams };
      fetchUsers(updated);
      return updated;
    });
  };

  /**
   * Delete user and update local state.
   */
  const deleteUser = async (id: number) => {
    await deleteUserApi(id);
    setData((prev) => prev.filter((u) => u.id !== id));
    setCount((prev) => prev - 1);
  };

  /**
   * Update user locally (e.g., after profile picture upload).
   */
  const updateUserLocal = (updatedUser: Partial<User> & { id: number }) => {
    setData((prev) =>
      prev.map((u) =>
        u.id === updatedUser.id ? { ...u, ...updatedUser } : u
      )
    );
  };

  /**
   * Initial fetch on mount.
   */
  useEffect(() => {
    fetchUsers();
    // intentionally run once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    data,
    count,
    loading,
    params,
    setParams,
    fetchUsers,
    deleteUser,
    updateUserLocal,
  };
}
import { useState } from "react";
import { deleteAccountApi } from "@/api/accounts/accounts";
import { DeleteAccountResponse } from "./types";

export function useDeleteAccount() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteAccount = async (
    payload: { id?: number; ids?: number[] }
  ): Promise<DeleteAccountResponse | null> => {
    try {
      setLoading(true);
      const res = await deleteAccountApi(payload);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to delete account");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    deleteAccount,
    loading,
    error,
  };
}
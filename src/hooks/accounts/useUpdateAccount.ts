import { useState } from "react";
import { updateAccountApi } from "@/api/accounts/accounts";
import { UpdateAccountRequest, Account } from "./types";

export function useUpdateAccount() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateAccount = async (
    id: number,
    payload: UpdateAccountRequest
  ): Promise<Account[] | null> => {
    try {
      setLoading(true);
      const res = await updateAccountApi(id, payload);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to update account");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    updateAccount,
    loading,
    error,
  };
}
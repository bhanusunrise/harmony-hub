import { useState } from "react";
import { createAccountApi } from "@/api/accounts/accounts";
import { CreateAccountRequest, Account } from "./types";

export function useCreateAccount() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createAccount = async (
    payload: CreateAccountRequest
  ): Promise<Account[] | null> => {
    try {
      setLoading(true);
      const res = await createAccountApi(payload);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to create account");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    createAccount,
    loading,
    error,
  };
}
import { useState } from "react";
import { createTransactionApi } from "@/api/transactions/transactions";
import {
  Transaction,
  CreateTransactionRequest,
} from "./types";

export function useCreateTransaction() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createTransaction = async (
    payload: CreateTransactionRequest
  ): Promise<Transaction | null> => {
    try {
      setLoading(true);
      setError(null);

      const res = await createTransactionApi(payload);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to create transaction");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    createTransaction,
    loading,
    error,
  };
}
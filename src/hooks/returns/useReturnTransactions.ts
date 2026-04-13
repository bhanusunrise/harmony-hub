import { useEffect, useState } from "react";
import { getReturnTransactionsApi } from "@/api/returns/returns";
import {
  ReturnTransaction,
  FetchReturnTransactionsResponse,
} from "./types";

export function useReturnTransactions(returnId?: number) {
  const [data, setData] = useState<ReturnTransaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = async () => {
    if (!returnId) {
      setData([]);
      return;
    }

    try {
      setLoading(true);
      const res: FetchReturnTransactionsResponse =
        await getReturnTransactionsApi(returnId);
      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [returnId]);

  return {
    data,
    loading,
    error,
    refetch: fetchTransactions,
  };
}
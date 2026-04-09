import { useEffect, useState } from "react";
import { getTransactionsApi } from "@/api/transactions/transactions";
import {
  Transaction,
  FetchTransactionsParams,
  FetchTransactionsResponse,
} from "./types";

export function useTransactions(params?: FetchTransactionsParams) {
  const [data, setData] = useState<Transaction[]>([]);
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const res: FetchTransactionsResponse = await getTransactionsApi(params);
      setData(res.data);
      setCount(res.count);
    } catch (err: any) {
      setError(err.message || "Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [JSON.stringify(params)]); // 🔥 same pattern

  return {
    data,
    count,
    loading,
    error,
    refetch: fetchTransactions,
  };
}
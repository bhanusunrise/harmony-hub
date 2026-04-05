import { useEffect, useState } from "react";
import { getAccountsApi } from "@/api/accounts/accounts";
import {
  Account,
  FetchAccountsParams,
  FetchAccountsResponse,
} from "./types";

export function useAccounts(params?: FetchAccountsParams) {
  const [data, setData] = useState<Account[]>([]);
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      const res: FetchAccountsResponse = await getAccountsApi(params);
      setData(res.data);
      setCount(res.count);
    } catch (err: any) {
      setError(err.message || "Failed to fetch accounts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, [JSON.stringify(params)]); // 🔥 same pattern

  return {
    data,
    count,
    loading,
    error,
    refetch: fetchAccounts,
  };
}
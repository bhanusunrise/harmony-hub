import { useEffect, useState, useCallback } from "react";
import { getAccountsApi } from "@/api/accounts/accounts";
import {
  Account,
  FetchAccountsParams,
  FetchAccountsResponse,
} from "./types";

export function useAccounts(initialParams?: FetchAccountsParams) {
  const [params, setParams] = useState<FetchAccountsParams>(
    initialParams || {}
  );

  const [data, setData] = useState<Account[]>([]);
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /*
    Fetch accounts based on current params.
  */
  const fetchAccounts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const res: FetchAccountsResponse = await getAccountsApi(params);

      setData(res.data);
      setCount(res.count);
    } catch (err: any) {
      setError(err.message || "Failed to fetch accounts");
    } finally {
      setLoading(false);
    }
  }, [params]);

  /*
    Trigger fetch when params change.
  */
  useEffect(() => {
    fetchAccounts();
  }, [fetchAccounts]);

  /*
    Update query parameters (search, pagination, sorting).
    Merges with existing params.
  */
  const updateParams = (newParams: Partial<FetchAccountsParams>) => {
    setParams((prev) => ({
      ...prev,
      ...newParams,
    }));
  };

  return {
    data,
    count,
    loading,
    error,

    params,
    setParams: updateParams,

    refetch: fetchAccounts,
  };
}
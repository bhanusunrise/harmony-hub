import { useEffect, useState } from "react";
import { getSupplierReturnTransactionsApi } from "@/api/supplier_returns/supplier_returns";
import { SupplierReturnTransaction } from "./types";

export function useSupplierReturnTransactions(returnId: number | null) {
  const [data, setData] = useState<SupplierReturnTransaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = async () => {
    if (!returnId) return;

    try {
      setLoading(true);
      const res = await getSupplierReturnTransactionsApi(returnId);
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
import { useEffect, useState } from "react";
import { getSaleTransactionsApi } from "@/api/billing/bills";
import { SaleTransaction } from "./types";

export function useSaleTransactions(saleId?: number) {
  const [data, setData] = useState<SaleTransaction[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTransactions = async () => {
    if (!saleId) return;

    try {
      setLoading(true);
      const res = await getSaleTransactionsApi(saleId);
      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [saleId]);

  return {
    data,
    loading,
    error,
    refetch: fetchTransactions,
  };
}
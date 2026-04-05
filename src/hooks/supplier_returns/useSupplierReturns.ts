import { useEffect, useState } from "react";
import { getSupplierReturnsApi } from "@/api/supplier_returns/supplier_returns";
import {
  SupplierReturn,
  FetchSupplierReturnsResponse,
} from "./types";

export function useSupplierReturns() {
  const [data, setData] = useState<SupplierReturn[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSupplierReturns = async () => {
    try {
      setLoading(true);
      const res: FetchSupplierReturnsResponse =
        await getSupplierReturnsApi();
      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch supplier returns");
    } finally {
      setLoading(false);
    }
  };

  // 🔥 LOCAL ADD
  const addSupplierReturnLocal = (newReturn: SupplierReturn) => {
    setData((prev) => [newReturn, ...prev]);
  };

  // 🔥 LOCAL DELETE
  const deleteSupplierReturnLocal = (id: number) => {
    setData((prev) => prev.filter((r) => r.id !== id));
  };

  useEffect(() => {
    fetchSupplierReturns();
  }, []);

  return {
    data,
    loading,
    error,
    refetch: fetchSupplierReturns,
    addSupplierReturnLocal,
    deleteSupplierReturnLocal,
  };
}
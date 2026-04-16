import { useEffect, useState } from "react";
import { getSupplierOrderByIdApi } from "@/api/supplier_orders/supplier_orders";
import { SupplierOrder } from "./types";

export function useSupplierOrder(id?: number) {
  const [data, setData] = useState<SupplierOrder | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOrder = async () => {
    if (!id) return;

    try {
      setLoading(true);
      setError(null); // 🔥 reset

      const res = await getSupplierOrderByIdApi(id);
      setData(res);
    } catch (err: any) {
      setError(err.message || "Failed to fetch supplier order");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  return {
    data,
    loading,
    error,
    refetch: fetchOrder,
  };
}
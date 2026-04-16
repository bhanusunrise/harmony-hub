import { useEffect, useState } from "react";
import { getSupplierOrdersApi } from "@/api/supplier_orders/supplier_orders";
import {
  SupplierOrder,
  FetchSupplierOrdersParams,
  FetchSupplierOrdersResponse,
} from "./types";

export function useSupplierOrders(params?: FetchSupplierOrdersParams) {
  const [data, setData] = useState<SupplierOrder[]>([]);
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null); // 🔥 reset

      const res: FetchSupplierOrdersResponse =
        await getSupplierOrdersApi(params);

      setData(res.data);
      setCount(res.count);
    } catch (err: any) {
      setError(err.message || "Failed to fetch supplier orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [JSON.stringify(params)]);

  return {
    data,
    count,
    loading,
    error,
    refetch: fetchOrders,
  };
}
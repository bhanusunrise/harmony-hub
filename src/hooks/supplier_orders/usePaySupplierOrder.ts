import { useState } from "react";
import { paySupplierOrderApi } from "@/api/supplier_orders/supplier_orders";
import {
  PaySupplierOrderRequest,
  PaySupplierOrderResponse,
} from "./types";

export function usePaySupplierOrder() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const paySupplierOrder = async (
    id: number,
    payload: PaySupplierOrderRequest
  ): Promise<PaySupplierOrderResponse> => {
    try {
      setLoading(true);
      setError(null); // 🔥 reset

      const res = await paySupplierOrderApi(id, payload);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to pay supplier order");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    paySupplierOrder,
    loading,
    error,
  };
}
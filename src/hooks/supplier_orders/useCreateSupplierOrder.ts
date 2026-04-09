import { useState } from "react";
import { createSupplierOrderApi } from "@/api/supplier_orders/supplier_orders";
import { CreateSupplierOrderRequest } from "./types";

export function useCreateSupplierOrder() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createSupplierOrder = async (data: CreateSupplierOrderRequest) => {
    try {
      setLoading(true);

      // ⚠️ ensure location_id exists
      if (!data.location_id) {
        throw new Error("location_id is required");
      }

      const res = await createSupplierOrderApi(data);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to create supplier order");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    createSupplierOrder,
    loading,
    error,
  };
}
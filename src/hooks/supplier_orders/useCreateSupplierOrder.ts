import { useState } from "react";
import { createSupplierOrderApi } from "@/api/supplier_orders/supplier_orders";
import { CreateSupplierOrderRequest } from "./types";

export function useCreateSupplierOrder() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createSupplierOrder = async (data: CreateSupplierOrderRequest) => {
    try {
      setLoading(true);
      setError(null); // 🔥 reset

      if (!data.location_id) {
        throw new Error("location_id is required");
      }

      // 🔥 optional validation (barcode OR item_id)
      data.items.forEach((item, index) => {
        if (!item.item_id && !item.barcode) {
          throw new Error(`Item at index ${index} requires item_id or barcode`);
        }
      });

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
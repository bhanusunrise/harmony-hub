import { useState } from "react";
import { updateSupplierOrderApi } from "@/api/supplier_orders/supplier_orders";
import { UpdateSupplierOrderRequest } from "./types";

export function useUpdateSupplierOrder() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateSupplierOrder = async (
    id: number,
    data: UpdateSupplierOrderRequest
  ) => {
    try {
      setLoading(true);
      setError(null); // 🔥 reset

      // 🔥 validate items
      data.items?.forEach((item, index) => {
        if (!item.item_id && !item.barcode) {
          throw new Error(`Item at index ${index} requires item_id or barcode`);
        }
      });

      const res = await updateSupplierOrderApi(id, data);
      return res;
    } catch (err: any) {
      setError(err.message || "Failed to update supplier order");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    updateSupplierOrder,
    loading,
    error,
  };
}
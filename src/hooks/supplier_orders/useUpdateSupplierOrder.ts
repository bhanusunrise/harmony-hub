import { useState } from "react";
import { updateSupplierOrderApi } from "@/api/supplier_orders/supplier_orders";
import { UpdateSupplierOrderRequest } from "./types";

/**
 * Hook to update supplier orders.
 * Handles validation and payload normalization.
 */
export function useUpdateSupplierOrder() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateSupplierOrder = async (
    id: number,
    data: UpdateSupplierOrderRequest
  ) => {
    try {
      setLoading(true);
      setError(null);

      /**
       * Normalize payload to avoid sending empty items array.
       */
      const payload: UpdateSupplierOrderRequest = {
        supplier_id: data.supplier_id,
        ordered_data: data.ordered_data,
        expected_date: data.expected_date,
      };

      /**
       * Only include items if valid and non-empty.
       */
      if (data.items && data.items.length > 0) {
        data.items.forEach((item, index) => {
          if (!item.item_id && !item.barcode) {
            throw new Error(
              `Item at index ${index} requires item_id or barcode`
            );
          }
        });

        payload.items = data.items;
      }

      /**
       * Call API.
       */
      const res = await updateSupplierOrderApi(id, payload);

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